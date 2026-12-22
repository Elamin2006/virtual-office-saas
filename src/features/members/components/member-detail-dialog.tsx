"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import type { MemberRecord } from "@/features/members/api/members-api";
import {
  MemberRoleBadge,
  MemberStatusBadge,
} from "@/features/members/components/member-badges";
import { useMember } from "@/features/members/hooks/use-members";
import {
  formatMemberDate,
  formatMemberDateTime,
  getMemberAvatarClass,
  getMemberInitials,
  getMemberName,
  getMemberPhone,
  getMemberTeamNames,
  getMembersLoadErrorMessage,
} from "@/features/members/lib/member-display";
import { cn } from "@/lib/utils";

interface MemberDetailDialogProps {
  organizationId: string;
  member: MemberRecord;
  fallbackTimeZone: string | null;
  onClose: () => void;
}

export function MemberDetailDialog({
  organizationId,
  member,
  fallbackTimeZone,
  onClose,
}: MemberDetailDialogProps) {
  const detailQuery = useMember(organizationId, member.id);
  const detail = detailQuery.data ?? member;
  const name = getMemberName(detail);
  const timeZone = detail.organization?.timezone ?? fallbackTimeZone;
  const teams = getMemberTeamNames(detail);
  const mentors = detail.mentors?.trim();
  const lastSeen = formatMemberDateTime(detail.last_seen_at, timeZone);
  const joinedAt = formatMemberDate(detail.created_at, timeZone);
  const revokedAt = formatMemberDateTime(detail.sessions_revoked_at, timeZone);

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogTitle className="text-heading-24">Member details</DialogTitle>

        <DialogDescription className="mt-1.5">
          Membership, team, and account details from your organization.
        </DialogDescription>

        {detailQuery.isError ? (
          <DashboardErrorState
            compact
            className="mt-4"
            title="Could not refresh member details"
            message={getMembersLoadErrorMessage(detailQuery.error)}
            onRetry={() => void detailQuery.refetch()}
            isRetrying={detailQuery.isFetching}
          />
        ) : null}

        <div className="mt-5 flex items-center gap-3.5 rounded-xl border border-border bg-muted/30 p-4">
          <span
            aria-hidden="true"
            className={cn(
              "body-sm-medium flex size-12 shrink-0 items-center justify-center rounded-full text-white",
              getMemberAvatarClass(detail),
            )}
          >
            {getMemberInitials(detail)}
          </span>

          <div className="min-w-0">
            <p className="body-md-medium truncate font-semibold text-foreground">
              {name}
            </p>

            <p className="body-sm-regular truncate text-muted-foreground">
              {getMemberPhone(detail)}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <MemberRoleBadge role={detail.role} />
              <MemberStatusBadge status={detail.status} />
            </div>
          </div>
        </div>

        <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="body-xs-medium text-muted-foreground">Teams</dt>
            <dd className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {teams.length > 0 ? (
                teams.map((teamName) => (
                  <span
                    key={teamName}
                    className="body-xs-medium inline-flex items-center rounded-full border border-border bg-muted px-2 py-0.5 text-foreground"
                  >
                    {teamName}
                  </span>
                ))
              ) : (
                <span className="body-sm-regular text-muted-foreground">
                  No teams assigned
                </span>
              )}
            </dd>
          </div>

          <div>
            <dt className="body-xs-medium text-muted-foreground">Mentors</dt>
            <dd className="body-sm-regular mt-1 break-words text-foreground">
              {mentors && mentors.length > 0 ? mentors : "Not assigned"}
            </dd>
          </div>

          <div>
            <dt className="body-xs-medium text-muted-foreground">Last seen</dt>
            <dd className="body-sm-regular mt-1 text-foreground">
              {lastSeen ?? "Never"}
            </dd>
          </div>

          <div>
            <dt className="body-xs-medium text-muted-foreground">Joined</dt>
            <dd className="body-sm-regular mt-1 text-foreground">
              {joinedAt ?? "Not available"}
            </dd>
          </div>

          <div>
            <dt className="body-xs-medium text-muted-foreground">
              Sessions revoked
            </dt>
            <dd className="body-sm-regular mt-1 text-foreground">
              {revokedAt ?? "Never"}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex justify-end">
          <Button
            type="button"
            variant="outline"
            size="48"
            onClick={onClose}
            className="h-10! w-auto! rounded-lg border-border px-5 text-base! font-medium! text-foreground!"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
