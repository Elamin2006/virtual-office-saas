import {
  Monitor,
  MonitorSmartphone,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import {
  getSessionDevice,
  getSessionDeviceLabel,
} from "@/features/account-sessions/utils/session-device";
import type { AuthSession } from "@/features/auth/types/auth";

interface AccountSessionsSummaryProps {
  totalCount: number;
  otherCount: number;
  currentSession: AuthSession;
}

interface SummaryItem {
  id: string;
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
}

export function AccountSessionsSummary({
  totalCount,
  otherCount,
  currentSession,
}: AccountSessionsSummaryProps) {
  const currentDeviceLabel = getSessionDeviceLabel(
    getSessionDevice(currentSession),
  );

  const items: readonly SummaryItem[] = [
    {
      id: "active",
      label: "Active sessions",
      value: String(totalCount),
      description:
        totalCount === 1
          ? "1 session signed in to this account."
          : `${totalCount} sessions signed in to this account.`,
      icon: ShieldCheck,
    },
    {
      id: "current",
      label: "This device",
      value: currentDeviceLabel,
      description: "Identified by the server as your current session.",
      icon: Monitor,
    },
    {
      id: "other",
      label: "Other sessions",
      value: String(otherCount),
      description:
        otherCount === 0
          ? "No other browsers or devices are signed in."
          : "Signed in on other browsers or devices.",
      icon: MonitorSmartphone,
    },
  ];

  return (
    <section aria-labelledby="account-sessions-summary-title">
      <h2 id="account-sessions-summary-title" className="sr-only">
        Session summary
      </h2>

      <dl className="grid gap-3 sm:grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5"
            >
              <div className="flex items-center gap-2">
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4 shrink-0 text-[var(--action-primary-default)] dark:text-violet-300"
                />

                <dt className="body-xs-medium uppercase tracking-wide text-muted-foreground">
                  {item.label}
                </dt>
              </div>

              <dd className="text-heading-24 mt-2.5 font-bold break-words tracking-tight text-foreground">
                {item.value}
              </dd>

              <dd className="body-xs-regular mt-1 text-muted-foreground">
                {item.description}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
