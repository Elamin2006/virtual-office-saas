"use client";

import { useQueryClient } from "@tanstack/react-query";
import { CircleAlert, CircleCheck } from "lucide-react";
import { useEffect, useState } from "react";

import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import { useTeams } from "@/features/dashboard/hooks/use-dashboard-queries";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { ORG_ROLE_LABELS } from "@/features/auth/lib/membership";
import type {
  MembershipStatus,
  OrgRole,
} from "@/features/auth/types/auth";
import type {
  MemberRecord,
  MemberUpdatableStatus,
} from "@/features/members/api/members-api";
import { LiveMembersFilters } from "@/features/members/components/live-members-filters";
import { LiveMembersTable } from "@/features/members/components/live-members-table";
import { MemberDetailDialog } from "@/features/members/components/member-detail-dialog";
import { MemberInviteDialog } from "@/features/members/components/member-invite-dialog";
import { MemberRevokeSessionsDialog } from "@/features/members/components/member-revoke-sessions-dialog";
import { MemberStatusDialog } from "@/features/members/components/member-status-dialog";
import { MembersErrorState } from "@/features/members/components/members-error-state";
import { MembersPageHeader } from "@/features/members/components/members-page-header";
import { MembersPagination } from "@/features/members/components/members-pagination";
import { MembersSkeleton } from "@/features/members/components/members-skeleton";
import {
  useMembers,
  useRevokeMemberSessions,
  useUpdateMember,
} from "@/features/members/hooks/use-members";
import {
  getMemberActionErrorMessage,
  getMemberName,
  getMembersLoadErrorMessage,
} from "@/features/members/lib/member-display";
import { isApiError } from "@/lib/api/errors";

interface LiveMembersPageProps {
  organizationId: string;
  organizationName: string;
  timeZone: string | null;
  canManage: boolean;
}

interface StatusTarget {
  member: MemberRecord;
  nextStatus: MemberUpdatableStatus;
}

function getStatusSuccessMessage(
  member: MemberRecord,
  nextStatus: MemberUpdatableStatus,
): string {
  const name = getMemberName(member);

  if (nextStatus === "deactivated") {
    return `${name} was deactivated and removed from the organization.`;
  }

  if (nextStatus === "suspended") {
    return `${name} was suspended.`;
  }

  return `${name} is now active.`;
}

export function LiveMembersPage({
  organizationId,
  organizationName,
  timeZone,
  canManage,
}: LiveMembersPageProps) {
  const queryClient = useQueryClient();

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<OrgRole | null>(null);
  const [status, setStatus] = useState<MembershipStatus | null>(null);
  const [teamId, setTeamId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [viewTarget, setViewTarget] = useState<MemberRecord | null>(null);
  const [statusTarget, setStatusTarget] = useState<StatusTarget | null>(null);
  const [revokeTarget, setRevokeTarget] = useState<MemberRecord | null>(null);
  const [statusDialogError, setStatusDialogError] = useState<string | null>(
    null,
  );
  const [revokeDialogError, setRevokeDialogError] = useState<string | null>(
    null,
  );
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [searchInput]);

  const membersQuery = useMembers(organizationId, {
    role,
    status,
    search,
    teamId,
    page,
  });
  const teamsQuery = useTeams(organizationId);

  const updateRoleMutation = useUpdateMember(organizationId);
  const updateStatusMutation = useUpdateMember(organizationId);
  const revokeSessionsMutation = useRevokeMemberSessions(organizationId);

  const unauthorizedError = [
    membersQuery.error,
    updateRoleMutation.error,
    updateStatusMutation.error,
    revokeSessionsMutation.error,
  ].find((error) => isApiError(error) && error.status === 401);

  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  if (membersQuery.isPending) {
    return <MembersSkeleton />;
  }

  if (membersQuery.isError && !membersQuery.data) {
    const error = membersQuery.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <MembersPageHeader
          summary={`Members for ${organizationName}`}
          canInvite={false}
          onInvite={() => undefined}
        />

        <MembersErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load members"
          }
          message={getMembersLoadErrorMessage(error)}
          isUnauthorized={isUnauthorized}
          onRetry={() => void membersQuery.refetch()}
          isRetrying={membersQuery.isFetching}
        />
      </div>
    );
  }

  const members = membersQuery.data?.items ?? [];
  const meta = membersQuery.data?.meta ?? null;
  const totalMembers = meta?.total ?? members.length;
  const teams = teamsQuery.data?.items ?? [];
  const teamsErrorMessage = teamsQuery.isError
    ? "Teams could not be loaded, so the team filter is unavailable."
    : null;
  const hasActiveFilters =
    searchInput.trim().length > 0 ||
    search.length > 0 ||
    role !== null ||
    status !== null ||
    teamId !== null;

  const summary = `${totalMembers} ${
    totalMembers === 1 ? "member" : "members"
  } in ${organizationName}`;

  const busyMembershipId =
    (updateRoleMutation.isPending
      ? updateRoleMutation.variables?.membershipId
      : null) ??
    (updateStatusMutation.isPending
      ? updateStatusMutation.variables?.membershipId
      : null) ??
    (revokeSessionsMutation.isPending
      ? revokeSessionsMutation.variables?.membershipId
      : null) ??
    null;

  function clearFeedback() {
    setActionError(null);
    setSuccessMessage(null);
  }

  function handleSearchChange(value: string) {
    setSearchInput(value);
  }

  function handleRoleFilterChange(value: OrgRole | null) {
    setRole(value);
    setPage(1);
  }

  function handleStatusFilterChange(value: MembershipStatus | null) {
    setStatus(value);
    setPage(1);
  }

  function handleTeamFilterChange(value: string | null) {
    setTeamId(value);
    setPage(1);
  }

  function handleResetFilters() {
    setSearchInput("");
    setSearch("");
    setRole(null);
    setStatus(null);
    setTeamId(null);
    setPage(1);
    setActionError(null);
  }

  function handleRoleChange(member: MemberRecord, nextRole: OrgRole) {
    if (!canManage || updateRoleMutation.isPending) {
      return;
    }

    clearFeedback();

    updateRoleMutation.mutate(
      { membershipId: member.id, role: nextRole },
      {
        onSuccess: () => {
          setSuccessMessage(
            `${getMemberName(member)}'s role was changed to ${ORG_ROLE_LABELS[nextRole]}.`,
          );
        },
        onError: (error) => {
          setActionError(
            getMemberActionErrorMessage(
              error,
              "We couldn't update that member's role. Please try again.",
            ),
          );

          if (isApiError(error) && error.status === 404) {
            void membersQuery.refetch();
          }
        },
      },
    );
  }

  function openStatusDialog(
    member: MemberRecord,
    nextStatus: MemberUpdatableStatus,
  ) {
    if (!canManage) {
      return;
    }

    clearFeedback();
    setStatusDialogError(null);
    setStatusTarget({ member, nextStatus });
  }

  function closeStatusDialog() {
    if (updateStatusMutation.isPending) {
      return;
    }

    setStatusTarget(null);
    setStatusDialogError(null);
  }

  function confirmStatusChange(reason: string) {
    if (!statusTarget || updateStatusMutation.isPending) {
      return;
    }

    const { member, nextStatus } = statusTarget;
    setStatusDialogError(null);
    setSuccessMessage(null);

    updateStatusMutation.mutate(
      {
        membershipId: member.id,
        status: nextStatus,
        reason: reason.trim() || undefined,
      },
      {
        onSuccess: () => {
          setStatusTarget(null);
          setSuccessMessage(getStatusSuccessMessage(member, nextStatus));
        },
        onError: (error) => {
          setStatusDialogError(
            getMemberActionErrorMessage(
              error,
              "We couldn't update that member's status. Please try again.",
            ),
          );

          if (isApiError(error) && error.status === 404) {
            void membersQuery.refetch();
          }
        },
      },
    );
  }

  function openRevokeDialog(member: MemberRecord) {
    if (!canManage) {
      return;
    }

    clearFeedback();
    setRevokeDialogError(null);
    setRevokeTarget(member);
  }

  function closeRevokeDialog() {
    if (revokeSessionsMutation.isPending) {
      return;
    }

    setRevokeTarget(null);
    setRevokeDialogError(null);
  }

  function confirmRevokeSessions(reason: string) {
    if (!revokeTarget || revokeSessionsMutation.isPending) {
      return;
    }

    const target = revokeTarget;
    setRevokeDialogError(null);
    setSuccessMessage(null);

    revokeSessionsMutation.mutate(
      {
        membershipId: target.id,
        reason: reason.trim() || undefined,
      },
      {
        onSuccess: () => {
          setRevokeTarget(null);
          setSuccessMessage(`Sessions for ${getMemberName(target)} were revoked.`);
        },
        onError: (error) => {
          setRevokeDialogError(
            getMemberActionErrorMessage(
              error,
              "We couldn't revoke that member's sessions. Please try again.",
            ),
          );

          if (isApiError(error) && error.status === 404) {
            void membersQuery.refetch();
          }
        },
      },
    );
  }

  function openInviteDialog() {
    clearFeedback();
    setIsInviteOpen(true);
  }

  function handleInvited(member: MemberRecord) {
    setIsInviteOpen(false);
    setActionError(null);
    setSuccessMessage(
      `Invitation sent to ${getMemberName(member)}. They’ll receive an SMS to join ${organizationName}.`,
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <MembersPageHeader
        summary={summary}
        canInvite={canManage}
        onInvite={openInviteDialog}
      />

      {successMessage ? (
        <p
          role="status"
          className="body-sm-medium flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200"
        >
          <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{successMessage}</span>
        </p>
      ) : null}

      {actionError ? (
        <p
          role="alert"
          className="body-sm-medium flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-3 text-destructive"
        >
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{actionError}</span>
        </p>
      ) : null}

      <section
        aria-label="Organization members"
        className="rounded-2xl border border-border bg-card p-4 sm:p-6"
      >
        <LiveMembersFilters
          search={searchInput}
          role={role}
          status={status}
          teamId={teamId}
          teams={teams}
          isTeamsLoading={teamsQuery.isPending}
          teamsErrorMessage={teamsErrorMessage}
          hasActiveFilters={hasActiveFilters}
          isFetching={membersQuery.isFetching && !membersQuery.isPending}
          onSearchChange={handleSearchChange}
          onRoleChange={handleRoleFilterChange}
          onStatusChange={handleStatusFilterChange}
          onTeamChange={handleTeamFilterChange}
          onReset={handleResetFilters}
        />

        {membersQuery.isError && membersQuery.data ? (
          <DashboardErrorState
            compact
            className="mt-4"
            title="Couldn't refresh members"
            message={getMembersLoadErrorMessage(membersQuery.error)}
            onRetry={() => void membersQuery.refetch()}
            isRetrying={membersQuery.isFetching}
          />
        ) : null}

        <LiveMembersTable
          rows={members}
          timeZone={timeZone}
          canManage={canManage}
          busyMembershipId={busyMembershipId}
          hasActiveFilters={hasActiveFilters}
          onRoleChange={handleRoleChange}
          onStatusChange={openStatusDialog}
          onView={setViewTarget}
          onRevokeSessions={openRevokeDialog}
          onResetFilters={handleResetFilters}
        />

        {meta ? (
          <MembersPagination
            meta={meta}
            itemCount={members.length}
            isFetching={membersQuery.isFetching}
            onPageChange={setPage}
          />
        ) : null}
      </section>

      {isInviteOpen ? (
        <MemberInviteDialog
          organizationId={organizationId}
          organizationName={organizationName}
          onClose={() => setIsInviteOpen(false)}
          onInvited={handleInvited}
        />
      ) : null}

      {viewTarget ? (
        <MemberDetailDialog
          key={viewTarget.id}
          organizationId={organizationId}
          member={viewTarget}
          fallbackTimeZone={timeZone}
          onClose={() => setViewTarget(null)}
        />
      ) : null}

      {statusTarget ? (
        <MemberStatusDialog
          key={`${statusTarget.member.id}:${statusTarget.nextStatus}`}
          member={statusTarget.member}
          nextStatus={statusTarget.nextStatus}
          isPending={updateStatusMutation.isPending}
          errorMessage={statusDialogError}
          onClose={closeStatusDialog}
          onConfirm={confirmStatusChange}
        />
      ) : null}

      {revokeTarget ? (
        <MemberRevokeSessionsDialog
          key={revokeTarget.id}
          member={revokeTarget}
          isPending={revokeSessionsMutation.isPending}
          errorMessage={revokeDialogError}
          onClose={closeRevokeDialog}
          onConfirm={confirmRevokeSessions}
        />
      ) : null}
    </div>
  );
}
