import { cn } from "@/lib/utils";

import { DemoDataBadge } from "@/features/dashboard/components/demo-data-badge";
import type {
  DashboardStat,
  DashboardStatTone,
} from "@/features/dashboard-home/data/dashboard-home-mock";

const FEATURED_BACKGROUND =
  "linear-gradient(115deg, #1b1b4f 0%, #1d4a78 55%, #0f8f9a 100%)";

const DETAIL_TONE_CLASSES: Record<
  Exclude<DashboardStatTone, "featured">,
  string
> = {
  default: "text-muted-foreground",
  success: "text-emerald-700 dark:text-emerald-300",
  warning: "text-amber-700 dark:text-amber-300",
};

interface DashboardStatCardProps {
  stat: DashboardStat;
  isDemo?: boolean;
}

export function DashboardStatCard({
  stat,
  isDemo = false,
}: DashboardStatCardProps) {
  const isFeatured = stat.tone === "featured";

  return (
    <article
      className={cn(
        "relative flex min-h-26 min-w-0 flex-col justify-center rounded-2xl border px-5 py-4",
        isFeatured
          ? "border-transparent text-white"
          : "border-border bg-card text-foreground",
      )}
      style={isFeatured ? { background: FEATURED_BACKGROUND } : undefined}
    >
      <div className="flex items-start justify-between gap-2">
        <p
          className={cn(
            "body-sm-regular",
            isFeatured ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {stat.label}
        </p>

        {isDemo ? (
          <DemoDataBadge
            className={
              isFeatured
                ? "border-white/40 bg-white/15 text-white dark:border-white/40 dark:bg-white/15 dark:text-white"
                : "shrink-0"
            }
          />
        ) : null}
      </div>

      <p className="mt-1 text-2xl leading-8 font-bold tracking-tight tabular-nums">
        {stat.value}
      </p>

      <p
        className={cn(
          "body-xs-regular mt-1 min-h-4",
          isFeatured
            ? "text-white/80"
            : DETAIL_TONE_CLASSES[stat.tone],
        )}
      >
        {stat.detail}
      </p>
    </article>
  );
}
