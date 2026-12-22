import { Building2, CalendarDays, UsersRound } from "lucide-react";

import {
  MEMBERSHIP_STATUS_LABELS,
  ORG_ROLE_LABELS,
} from "@/features/auth/lib/membership";
import type { AuthMembership } from "@/features/auth/types/auth";
import {
  MEMBERSHIP_STATUS_BADGE_CLASSES,
  ROLE_BADGE_CLASSES,
  formatProfileDate,
} from "@/features/profile/lib/profile-display";
import { cn } from "@/lib/utils";

interface ProfileMembershipsCardProps {
  memberships: readonly AuthMembership[];
  activeMembershipId: string | null;
}

export function ProfileMembershipsCard({
  memberships,
  activeMembershipId,
}: ProfileMembershipsCardProps) {
  return (
    <section
      aria-labelledby="profile-memberships-title"
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id="profile-memberships-title"
            className="text-base font-semibold tracking-tight text-foreground"
          >
            Organization memberships
          </h2>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            Every organization membership returned for your account. The active
            workspace uses admin, mentor, then student priority.
          </p>
        </div>

        <span className="body-xs-medium inline-flex shrink-0 items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-muted-foreground">
          {memberships.length}{" "}
          {memberships.length === 1 ? "membership" : "memberships"}
        </span>
      </div>

      {memberships.length > 0 ? (
        <ul className="mt-5 flex flex-col gap-3">
          {memberships.map((membership) => (
            <MembershipRow
              key={membership.id}
              membership={membership}
              isActiveMembership={membership.id === activeMembershipId}
            />
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-border bg-muted/40 p-4">
          <p className="body-sm-medium text-foreground">
            No organization memberships
          </p>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            Memberships appear here after an organization adds your phone
            number or accepts an invitation.
          </p>
        </div>
      )}
    </section>
  );
}

interface MembershipRowProps {
  membership: AuthMembership;
  isActiveMembership: boolean;
}

function MembershipRow({
  membership,
  isActiveMembership,
}: MembershipRowProps) {
  const organization = membership.organization;
  const teams = membership.teams ?? [];
  const joinedAt = formatProfileDate(membership.created_at);

  return (
    <li
      className={cn(
        "rounded-xl border p-4",
        isActiveMembership
          ? "border-primary/30 bg-primary/[0.03]"
          : "border-border bg-card",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="body-md-medium break-words font-semibold text-foreground">
              {organization.name}
            </p>

            {isActiveMembership ? (
              <span className="body-xs-medium inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[var(--action-primary-default)] dark:text-violet-200">
                Current workspace
              </span>
            ) : null}
          </div>

          <p className="body-xs-regular mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 break-all text-muted-foreground">
            <Building2 aria-hidden="true" className="size-3.5 shrink-0" />
            <span>{organization.slug}</span>
            <span aria-hidden="true">·</span>
            <span>{organization.timezone || "Timezone not provided"}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "body-xs-medium inline-flex items-center rounded-full border px-2.5 py-0.5",
              ROLE_BADGE_CLASSES[membership.role],
            )}
          >
            {ORG_ROLE_LABELS[membership.role]}
          </span>

          <span
            className={cn(
              "body-xs-medium inline-flex items-center rounded-full border px-2.5 py-0.5",
              MEMBERSHIP_STATUS_BADGE_CLASSES[membership.status],
            )}
          >
            {MEMBERSHIP_STATUS_LABELS[membership.status]}
          </span>
        </div>
      </div>

      <dl className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-3.5">
        {joinedAt ? (
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Joined</dt>
            <CalendarDays
              aria-hidden="true"
              className="size-3.5 shrink-0 text-muted-foreground"
            />
            <dd className="body-xs-regular text-muted-foreground">
              Joined {joinedAt}
            </dd>
          </div>
        ) : null}

        <div className="flex min-w-0 items-center gap-1.5">
          <dt className="sr-only">Teams</dt>
          <UsersRound
            aria-hidden="true"
            className="size-3.5 shrink-0 text-muted-foreground"
          />
          <dd className="body-xs-regular flex flex-wrap items-center gap-1.5 text-muted-foreground">
            {teams.length > 0 ? (
              teams.map((team) => (
                <span
                  key={team.id}
                  className="body-xs-medium inline-flex items-center rounded-full border border-border bg-muted px-2 py-0.5 text-foreground"
                >
                  {team.name}
                </span>
              ))
            ) : (
              <span>No teams assigned</span>
            )}
          </dd>
        </div>
      </dl>
    </li>
  );
}
