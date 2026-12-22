import { ShieldCheck } from "lucide-react";

import type { ProfileContext } from "@/features/profile/lib/profile-context";
import {
  MEMBERSHIP_STATUS_BADGE_CLASSES,
  ROLE_BADGE_CLASSES,
} from "@/features/profile/lib/profile-display";
import { cn } from "@/lib/utils";

interface ProfileAccessCardProps {
  profile: ProfileContext;
}

export function ProfileAccessCard({ profile }: ProfileAccessCardProps) {
  const hasMembershipRole = profile.organizationRole !== null;
  const hasMembershipStatus = profile.membershipStatus !== null;

  return (
    <section
      aria-labelledby="profile-access-title"
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2
            id="profile-access-title"
            className="text-base font-semibold tracking-tight text-foreground"
          >
            Role &amp; permissions
          </h2>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            Organization roles come from your active membership. Platform admin
            is a user-level flag.
          </p>
        </div>

        <ShieldCheck
          aria-hidden="true"
          className="size-5 shrink-0 text-muted-foreground"
        />
      </div>

      <dl className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
        <div className="min-w-0">
          <dt className="body-xs-medium uppercase tracking-wide text-muted-foreground">
            Current UI role
          </dt>

          <dd className="mt-2 flex flex-wrap items-center gap-2">
            {profile.organizationRole ? (
              <span
                className={cn(
                  "body-xs-medium inline-flex items-center rounded-full border px-2.5 py-0.5",
                  ROLE_BADGE_CLASSES[profile.organizationRole],
                )}
              >
                {profile.organizationRoleLabel}
              </span>
            ) : null}

            {profile.isPlatformAdmin ? (
              <span className="body-xs-medium inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-200">
                Platform admin
              </span>
            ) : null}

            {!hasMembershipRole && !profile.isPlatformAdmin ? (
              <span className="body-xs-medium inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-muted-foreground">
                {profile.roleLabel}
              </span>
            ) : null}
          </dd>
        </div>

        <div className="min-w-0">
          <dt className="body-xs-medium uppercase tracking-wide text-muted-foreground">
            Active organization
          </dt>

          <dd className="body-sm-medium mt-2 break-words text-foreground">
            {profile.organization?.name ?? "None"}
          </dd>
        </div>

        {hasMembershipStatus ? (
          <div className="min-w-0">
            <dt className="body-xs-medium uppercase tracking-wide text-muted-foreground">
              Membership status
            </dt>

            <dd className="mt-2">
              <span
                className={cn(
                  "body-xs-medium inline-flex items-center rounded-full border px-2.5 py-0.5",
                  MEMBERSHIP_STATUS_BADGE_CLASSES[profile.membershipStatus!],
                )}
              >
                {profile.membershipStatusLabel}
              </span>
            </dd>
          </div>
        ) : null}
      </dl>

      <div className="mt-5 border-t border-border pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="body-xs-medium uppercase tracking-wide text-muted-foreground">
            Interface permissions
          </h3>

          <span className="body-xs-regular text-muted-foreground">
            {profile.permissions.length}{" "}
            {profile.permissions.length === 1 ? "permission" : "permissions"}
          </span>
        </div>

        {profile.permissions.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {profile.permissions.map((permission) => (
              <li
                key={permission}
                className="body-xs-medium rounded-lg border border-border bg-muted/60 px-2.5 py-1.5 break-all text-foreground"
              >
                {permission}
              </li>
            ))}
          </ul>
        ) : (
          <p className="body-sm-regular mt-2 text-muted-foreground">
            No interface permissions apply to this session.
          </p>
        )}

        <p className="body-xs-regular mt-4 rounded-lg border border-border bg-muted/40 px-3.5 py-2.5 text-muted-foreground">
          Permission keys are derived in the browser from your server-returned
          role for interface presentation only. The server remains authoritative
          for authorization on every request.
        </p>
      </div>
    </section>
  );
}
