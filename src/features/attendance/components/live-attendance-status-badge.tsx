import {
  ATTENDANCE_STATUS_DISPLAY,
  CORRECTION_REQUEST_STATUS_DISPLAY,
} from "@/features/attendance/lib/attendance-display";
import type {
  AttendanceStatus,
  CorrectionRequestStatus,
} from "@/features/attendance/types/attendance.types";
import { cn } from "@/lib/utils";

interface LiveAttendanceStatusBadgeProps {
  status: AttendanceStatus | null;
  className?: string;
}

export function LiveAttendanceStatusBadge({
  status,
  className,
}: LiveAttendanceStatusBadgeProps) {
  if (!status) {
    return (
      <span
        className={cn(
          "body-xs-medium inline-flex w-fit items-center rounded-full bg-muted px-2.5 py-1 whitespace-nowrap text-muted-foreground",
          className,
        )}
      >
        Unknown
      </span>
    );
  }

  const meta = ATTENDANCE_STATUS_DISPLAY[status];

  return (
    <span
      className={cn(
        "body-xs-medium inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 whitespace-nowrap",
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

interface CorrectionRequestStatusBadgeProps {
  status: CorrectionRequestStatus;
  className?: string;
}

export function CorrectionRequestStatusBadge({
  status,
  className,
}: CorrectionRequestStatusBadgeProps) {
  const meta = CORRECTION_REQUEST_STATUS_DISPLAY[status];

  return (
    <span
      className={cn(
        "body-xs-medium inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 whitespace-nowrap",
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
