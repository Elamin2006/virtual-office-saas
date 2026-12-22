import { Mail, Phone, ShieldCheck, UserRound } from "lucide-react";

import type { AuthUser } from "@/features/auth/types/auth";
import { getDisplayInitials } from "@/features/profile/lib/profile-display";
import { cn } from "@/lib/utils";

interface ProfileOverviewCardProps {
  user: AuthUser;
  roleLabel: string;
}

export function ProfileOverviewCard({
  user,
  roleLabel,
}: ProfileOverviewCardProps) {
  const displayName = user.name.trim() || "Cirvo member";
  const initials = getDisplayInitials(displayName);

  return (
    <section
      aria-labelledby="profile-overview-title"
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2
            id="profile-overview-title"
            className="text-base font-semibold tracking-tight text-foreground"
          >
            Profile
          </h2>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            Your signed-in account details.
          </p>
        </div>

        <UserRound
          aria-hidden="true"
          className="size-5 shrink-0 text-muted-foreground"
        />
      </div>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
        <span
          aria-hidden="true"
          className="body-lg-medium flex size-16 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200"
        >
          {initials}
        </span>

        <div className="min-w-0">
          <p className="text-heading-20 font-bold break-words tracking-tight text-foreground">
            {displayName}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="body-xs-medium inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-200">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              {roleLabel}
            </span>

            {user.is_platform_admin ? (
              <span className="body-xs-medium inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-muted-foreground">
                Platform administrator
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <dl className="mt-6 grid gap-x-4 gap-y-4 border-t border-border pt-5 sm:grid-cols-2">
        <div className="min-w-0">
          <dt className="body-xs-medium uppercase tracking-wide text-muted-foreground">
            Phone
          </dt>

          <dd className="body-sm-medium mt-1.5 flex items-start gap-2 break-words text-foreground">
            <Phone
              aria-hidden="true"
              strokeWidth={1.75}
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <span>{user.phone || "Not provided"}</span>
          </dd>
        </div>

        <div className="min-w-0">
          <dt className="body-xs-medium uppercase tracking-wide text-muted-foreground">
            Email
          </dt>

          <dd className="body-sm-medium mt-1.5 flex items-start gap-2 break-words text-foreground">
            <Mail
              aria-hidden="true"
              strokeWidth={1.75}
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <span>{user.email || "Not provided"}</span>
          </dd>
        </div>
      </dl>

      <div className="mt-5 rounded-xl border border-border bg-muted/40 p-4">
        <p className="body-xs-medium uppercase tracking-wide text-muted-foreground">
          Account security
        </p>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <SecurityFlag
            label="Two-step verification"
            enabled={user.two_factor_enabled}
            enabledLabel="Enabled"
            disabledLabel="Disabled"
          />

          <SecurityFlag
            label="Two-step requirement"
            enabled={user.two_factor_required}
            enabledLabel="Required"
            disabledLabel="Not required"
          />
        </div>
      </div>
    </section>
  );
}

interface SecurityFlagProps {
  label: string;
  enabled: boolean;
  enabledLabel: string;
  disabledLabel: string;
}

function SecurityFlag({
  label,
  enabled,
  enabledLabel,
  disabledLabel,
}: SecurityFlagProps) {
  return (
    <div className="min-w-0">
      <p className="body-xs-regular text-muted-foreground">{label}</p>

      <p
        className={cn(
          "body-sm-medium mt-0.5",
          enabled
            ? "text-emerald-700 dark:text-emerald-300"
            : "text-foreground",
        )}
      >
        {enabled ? enabledLabel : disabledLabel}
      </p>
    </div>
  );
}
