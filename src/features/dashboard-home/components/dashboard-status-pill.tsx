import { cn } from "@/lib/utils";

import type { DashboardBadgeTone } from "@/features/dashboard-home/data/dashboard-home-mock";

const BADGE_TONE_CLASSES: Record<
  DashboardBadgeTone,
  { container: string; dot: string }
> = {
  success: {
    container:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200",
    dot: "bg-emerald-600 dark:bg-emerald-400",
  },
  warning: {
    container:
      "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-200",
    dot: "bg-amber-600 dark:bg-amber-400",
  },
  danger: {
    container: "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-200",
    dot: "bg-red-600 dark:bg-red-400",
  },
  info: {
    container: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-200",
    dot: "bg-blue-600 dark:bg-blue-400",
  },
};

interface DashboardStatusPillProps {
  label: string;
  tone: DashboardBadgeTone;
}

export function DashboardStatusPill({
  label,
  tone,
}: DashboardStatusPillProps) {
  const classes = BADGE_TONE_CLASSES[tone];

  return (
    <span
      className={cn(
        "body-xs-medium inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full px-2.5 whitespace-nowrap",
        classes.container,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", classes.dot)}
      />

      {label}
    </span>
  );
}
