import type { ScheduledSessionState } from "@/features/schedules/api/schedules-api";
import { SCHEDULED_SESSION_STATE_META } from "@/features/schedules/lib/schedule-display";
import { cn } from "@/lib/utils";

interface ScheduledSessionStateBadgeProps {
  state: ScheduledSessionState;
  className?: string;
}

export function ScheduledSessionStateBadge({
  state,
  className,
}: ScheduledSessionStateBadgeProps) {
  const meta = SCHEDULED_SESSION_STATE_META[state];

  return (
    <span
      className={cn(
        "body-xs-medium inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.75 whitespace-nowrap",
        meta.badgeClassName,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", meta.dotClassName)}
      />

      {meta.label}
    </span>
  );
}
