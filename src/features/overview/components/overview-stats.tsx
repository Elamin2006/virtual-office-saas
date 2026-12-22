import { RefreshCw } from "lucide-react";
import type { ReactNode } from "react";

import { DemoDataBadge } from "@/features/dashboard/components/demo-data-badge";
import { cn } from "@/lib/utils";

export type OverviewLiveState =
  | "loading"
  | "ready"
  | "error"
  | "no-organization";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  variant?: "default" | "primary" | "warning" | "danger";
  isDemo?: boolean;
  action?: ReactNode;
}

function StatCard({
  title,
  value,
  description,
  variant = "default",
  isDemo = false,
  action,
}: StatCardProps) {
  const primary = variant === "primary";

  return (
    <article
      className={cn(
        "flex min-h-32 flex-col justify-between rounded-2xl p-4 sm:p-5",
        primary
          ? "bg-linear-to-r from-cyan-500 via-blue-500 to-violet-500 text-white"
          : "border border-border bg-card text-foreground",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p
          className={cn(
            "text-sm",
            primary ? "text-white/90" : "text-muted-foreground",
            variant === "warning" && "text-amber-700",
            variant === "danger" && "text-red-600",
          )}
        >
          {title}
        </p>

        {isDemo ? (
          <DemoDataBadge
            className={
              primary
                ? "border-white/40 bg-white/15 text-white dark:border-white/40 dark:bg-white/15 dark:text-white"
                : undefined
            }
          />
        ) : null}
      </div>

      <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>

      <div>
        <p
          className={cn(
            "mt-2 text-xs sm:text-sm",
            primary ? "text-white/90" : "text-muted-foreground",
            variant === "warning" && "text-amber-700",
            variant === "danger" && "text-red-600",
          )}
        >
          {description}
        </p>

        {action}
      </div>
    </article>
  );
}

interface OverviewStatsProps {
  connectedNow: number | null;
  connectedNowState: OverviewLiveState;
  connectedNowErrorMessage?: string | null;
  onRetryConnectedNow?: () => void;
  isRetryingConnectedNow?: boolean;
  expectedToday: number | null;
  isExpectedLoading?: boolean;
  isDemoSession?: boolean;
}

export function OverviewStats({
  connectedNow,
  connectedNowState,
  connectedNowErrorMessage,
  onRetryConnectedNow,
  isRetryingConnectedNow = false,
  expectedToday,
  isExpectedLoading = false,
  isDemoSession = false,
}: OverviewStatsProps) {
  const expectedLabel =
    expectedToday !== null
      ? `${expectedToday} member${expectedToday === 1 ? "" : "s"} expected today`
      : isExpectedLoading
        ? "Loading expected members…"
        : "Expected member count unavailable";

  const connectedValue =
    !isDemoSession && connectedNowState === "ready"
      ? String(connectedNow ?? 0)
      : isDemoSession
        ? "11"
        : "—";

  const connectedDescription = isDemoSession
    ? "of 14 expected"
    : connectedNowState === "loading"
      ? "Loading live presence…"
      : connectedNowState === "error"
        ? (connectedNowErrorMessage ?? "Live presence could not be loaded.")
        : connectedNowState === "no-organization"
          ? "No active organization selected."
          : expectedLabel;

  return (
    <section
      aria-label="Dashboard summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      <div className="xl:col-span-2">
        <StatCard
          title="Connected now"
          value={connectedValue}
          description={connectedDescription}
          variant="primary"
          isDemo={isDemoSession}
          action={
            !isDemoSession &&
            connectedNowState === "error" &&
            onRetryConnectedNow ? (
              <button
                type="button"
                onClick={onRetryConnectedNow}
                disabled={isRetryingConnectedNow}
                aria-busy={isRetryingConnectedNow}
                className="mt-2 inline-flex h-7 items-center gap-1.5 rounded-md border border-white/40 px-2.5 text-xs font-medium text-white transition-colors hover:bg-white/10 disabled:pointer-events-none disabled:opacity-60"
              >
                <RefreshCw
                  aria-hidden="true"
                  className={cn(
                    "size-3.5",
                    isRetryingConnectedNow && "animate-spin",
                  )}
                />
                {isRetryingConnectedNow ? "Trying again…" : "Retry presence"}
              </button>
            ) : null
          }
        />
      </div>

      <StatCard
        title="On time"
        value="6"
        description="▲ 6%"
        isDemo
      />

      <StatCard
        title="Late"
        value="4"
        description="▲ 1"
        variant="warning"
        isDemo
      />

      <StatCard
        title="Absent"
        value="1"
        description="Final after window"
        variant="danger"
        isDemo
      />

      <StatCard
        title="Pending review"
        value="1"
        description="Needs a decision"
        isDemo
      />
    </section>
  );
}
