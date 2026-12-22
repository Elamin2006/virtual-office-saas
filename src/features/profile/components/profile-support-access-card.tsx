import { Building2, Clock } from "lucide-react";

import type { AuthSupportAccessGrant } from "@/features/auth/types/auth";
import { formatProfileDate } from "@/features/profile/lib/profile-display";

interface ProfileSupportAccessCardProps {
  grants: readonly AuthSupportAccessGrant[];
}

export function ProfileSupportAccessCard({
  grants,
}: ProfileSupportAccessCardProps) {
  if (grants.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="profile-support-access-title"
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2
            id="profile-support-access-title"
            className="text-base font-semibold tracking-tight text-foreground"
          >
            Support access
          </h2>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            Time-limited organization access granted to platform support and
            returned by the server.
          </p>
        </div>

        <span className="body-xs-medium inline-flex shrink-0 items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-muted-foreground">
          {grants.length} {grants.length === 1 ? "grant" : "grants"}
        </span>
      </div>

      <ul className="mt-5 grid gap-3 md:grid-cols-2">
        {grants.map((grant) => {
          const expiresAt = formatProfileDate(grant.expires_at);

          return (
            <li
              key={grant.id}
              className="rounded-xl border border-border bg-muted/30 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="body-md-medium break-words font-semibold text-foreground">
                    {grant.organization.name}
                  </p>

                  <p className="body-xs-regular mt-1 break-all text-muted-foreground">
                    {grant.organization.slug}
                  </p>
                </div>

                <span className="body-xs-medium inline-flex shrink-0 items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-muted-foreground">
                  Expires
                </span>
              </div>

              <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-3">
                <div className="flex items-center gap-1.5">
                  <dt className="sr-only">Organization</dt>
                  <Building2
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-muted-foreground"
                  />
                  <dd className="body-xs-regular text-muted-foreground">
                    {grant.organization.timezone || "Timezone not provided"}
                  </dd>
                </div>

                <div className="flex items-center gap-1.5">
                  <dt className="sr-only">Expires</dt>
                  <Clock
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-muted-foreground"
                  />
                  <dd className="body-xs-regular text-muted-foreground">
                    {expiresAt ? `Expires ${expiresAt}` : "Expiry not provided"}
                  </dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
