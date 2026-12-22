import {
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  XCircle,
} from "lucide-react";

import type {
  AuthOrganization,
  AuthOrganizationRules,
  OrganizationStatus,
} from "@/features/auth/types/auth";
import {
  formatAttendancePercent,
  formatProfileDate,
  getOrganizationStatusBadgeClasses,
  getOrganizationStatusLabel,
} from "@/features/profile/lib/profile-display";
import { cn } from "@/lib/utils";

interface OrganizationDetailsCardProps {
  organization: AuthOrganization | null;
  isPlatformAdmin: boolean;
  organizationRoleLabel: string | null;
  membershipStatusLabel: string | null;
  refreshFailed?: boolean;
}

const RULE_ROWS: ReadonlyArray<{
  key: keyof AuthOrganizationRules;
  label: string;
}> = [
  { key: "idle_tracking", label: "Idle tracking" },
  { key: "breaks_allowed", label: "Breaks allowed" },
  { key: "mentor_lateness_alerts", label: "Mentor lateness alerts" },
  { key: "recording_consent_notice", label: "Recording consent notice" },
  { key: "two_factor_required", label: "Two-factor verification required" },
];

export function OrganizationDetailsCard({
  organization,
  isPlatformAdmin,
  organizationRoleLabel,
  membershipStatusLabel,
  refreshFailed = false,
}: OrganizationDetailsCardProps) {
  return (
    <section
      aria-labelledby="organization-details-title"
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2
            id="organization-details-title"
            className="text-base font-semibold tracking-tight text-foreground"
          >
            Organization
          </h2>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            Active organization context for your current membership.
          </p>
        </div>

        <Building2
          aria-hidden="true"
          className="size-5 shrink-0 text-muted-foreground"
        />
      </div>

      {organization ? (
        <OrganizationBody
          organization={organization}
          organizationRoleLabel={organizationRoleLabel}
          membershipStatusLabel={membershipStatusLabel}
          refreshFailed={refreshFailed}
        />
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-border bg-muted/40 p-4">
          <p className="body-sm-medium text-foreground">
            No active organization
          </p>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            {isPlatformAdmin
              ? "Platform administration is a user-level flag and does not require an organization membership. Any memberships appear below."
              : "Your account has no active organization membership. Invited, suspended, or deactivated memberships appear below."}
          </p>
        </div>
      )}
    </section>
  );
}

interface OrganizationBodyProps {
  organization: AuthOrganization;
  organizationRoleLabel: string | null;
  membershipStatusLabel: string | null;
  refreshFailed: boolean;
}

function OrganizationBody({
  organization,
  organizationRoleLabel,
  membershipStatusLabel,
  refreshFailed,
}: OrganizationBodyProps) {
  const attendanceMinimum = formatAttendancePercent(
    organization.min_attendance_percent,
  );
  const createdAt = formatProfileDate(organization.created_at);
  const status = organization.status as OrganizationStatus;
  const statusLabel = getOrganizationStatusLabel(organization.status);
  const statusClasses = getOrganizationStatusBadgeClasses(
    organization.status,
  );

  const ruleRows = RULE_ROWS.filter(
    (rule) => typeof organization.rules?.[rule.key] === "boolean",
  );

  const contactName = organization.contact?.name?.trim();
  const contactPhone = organization.contact?.phone?.trim();

  return (
    <div className="mt-5">
      {refreshFailed ? (
        <p
          role="status"
          className="body-xs-regular mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"
        >
          Showing organization details cached from your profile. A fresh
          organization refresh was not available.
        </p>
      ) : null}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-heading-20 font-bold break-words tracking-tight text-foreground">
            {organization.name}
          </p>

          <p className="body-xs-regular mt-1 break-all text-muted-foreground">
            {organization.slug}
          </p>
        </div>

        <span
          className={cn(
            "body-xs-medium inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5",
            statusClasses,
          )}
        >
          {statusLabel}
        </span>
      </div>

      {organization.rejection_reason ? (
        <p className="body-xs-regular mt-3 rounded-lg border border-destructive/25 bg-destructive/5 px-3.5 py-2.5 text-destructive dark:text-red-200">
          {organization.rejection_reason}
        </p>
      ) : null}

      <dl className="mt-5 grid gap-x-4 gap-y-4 border-t border-border pt-5 sm:grid-cols-2">
        {organizationRoleLabel ? (
          <DetailField
            label="Your role"
            value={organizationRoleLabel}
            icon={Building2}
          />
        ) : null}

        {membershipStatusLabel ? (
          <DetailField
            label="Membership status"
            value={membershipStatusLabel}
            icon={CheckCircle2}
          />
        ) : null}

        <DetailField
          label="Timezone"
          value={organization.timezone || "Not provided"}
          icon={Clock}
        />

        {attendanceMinimum ? (
          <DetailField
            label="Minimum attendance"
            value={attendanceMinimum}
            icon={CheckCircle2}
          />
        ) : null}

        {createdAt ? (
          <DetailField
            label="Created"
            value={createdAt}
            icon={CalendarDays}
          />
        ) : null}

        {typeof organization.ai_transcripts_available === "boolean" ? (
          <DetailField
            label="AI transcripts"
            value={
              organization.ai_transcripts_available
                ? "Available"
                : "Not available"
            }
            icon={CheckCircle2}
          />
        ) : null}

        {contactName ? (
          <DetailField
            label="Organization contact"
            value={contactName}
            icon={Building2}
          />
        ) : null}

        {contactPhone ? (
          <DetailField
            label="Contact phone"
            value={contactPhone}
            icon={Phone}
          />
        ) : null}

        {organization.contact?.name && !contactName ? (
          <DetailField
            label="Organization contact"
            value="Not provided"
            icon={Mail}
          />
        ) : null}
      </dl>

      <div className="mt-5 border-t border-border pt-5">
        <h3 className="body-xs-medium uppercase tracking-wide text-muted-foreground">
          Organization rules
        </h3>

        {ruleRows.length > 0 ? (
          <ul className="mt-3 divide-y divide-border">
            {ruleRows.map((rule) => {
              const enabled = organization.rules?.[rule.key] === true;

              return (
                <li
                  key={rule.key}
                  className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                >
                  <span className="body-sm-regular text-foreground">
                    {rule.label}
                  </span>

                  <span
                    className={cn(
                      "body-xs-medium inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5",
                      enabled
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200"
                        : "border-border bg-muted text-muted-foreground",
                    )}
                  >
                    {enabled ? (
                      <CheckCircle2 aria-hidden="true" className="size-3.5" />
                    ) : (
                      <XCircle aria-hidden="true" className="size-3.5" />
                    )}
                    {enabled ? "Enabled" : "Disabled"}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="body-sm-regular mt-2 text-muted-foreground">
            No organization rule values were included in this response.
          </p>
        )}
      </div>

      {status === "suspended" || status === "rejected" ? (
        <p className="body-xs-regular mt-4 text-muted-foreground">
          Organization status is managed by the server. Changes cannot be made
          from this page.
        </p>
      ) : null}
    </div>
  );
}

interface DetailFieldProps {
  label: string;
  value: string;
  icon: typeof Building2;
}

function DetailField({ label, value, icon: Icon }: DetailFieldProps) {
  return (
    <div className="min-w-0">
      <dt className="body-xs-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>

      <dd className="body-sm-medium mt-1.5 flex items-start gap-2 break-words text-foreground">
        <Icon
          aria-hidden="true"
          strokeWidth={1.75}
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
        />
        <span>{value}</span>
      </dd>
    </div>
  );
}
