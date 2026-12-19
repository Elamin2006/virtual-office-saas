import {
  SESSION_STATUS_META,
  type SessionStatus,
} from "@/features/sessions/data/sessions-mock";
import { cn } from "@/lib/utils";

interface SessionStatusBadgeProps {
  status: SessionStatus;
  className?: string;
}

export function SessionStatusBadge({
  status,
  className,
}: SessionStatusBadgeProps) {
  const meta = SESSION_STATUS_META[status];

  return (
    <span
      className={cn(
        "body-sm-medium inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.75 whitespace-nowrap",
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
