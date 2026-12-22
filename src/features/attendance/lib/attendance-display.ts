import type {
  AttendanceSessionRecord,
  AttendanceStatus,
  CorrectionRequestStatus,
} from "@/features/attendance/types/attendance.types";
import {
  formatClockTime,
  formatShortDate,
  formatTimeRange,
  parseDateValue,
} from "@/features/dashboard/lib/dashboard-formatters";
import {
  getMemberAvatarClass,
  getMemberInitials,
  getMemberName,
  getMemberTeamNames,
} from "@/features/members/lib/member-display";
import { isApiError } from "@/lib/api/errors";

export interface StatusDisplayMeta {
  label: string;
  badgeClassName: string;
  dotClassName: string;
}

export const ATTENDANCE_STATUS_DISPLAY: Record<
  AttendanceStatus,
  StatusDisplayMeta
> = {
  on_time: {
    label: "On time",
    badgeClassName:
      "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    dotClassName: "bg-emerald-600 dark:bg-emerald-400",
  },
  late: {
    label: "Late",
    badgeClassName:
      "bg-amber-500/10 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
    dotClassName: "bg-amber-600 dark:bg-amber-400",
  },
  absent: {
    label: "Absent",
    badgeClassName:
      "bg-destructive/10 text-destructive dark:bg-destructive/20",
    dotClassName: "bg-destructive",
  },
  partial: {
    label: "Partial",
    badgeClassName:
      "bg-blue-500/10 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
    dotClassName: "bg-blue-600 dark:bg-blue-400",
  },
  excused: {
    label: "Excused",
    badgeClassName:
      "bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
    dotClassName: "bg-indigo-600 dark:bg-indigo-400",
  },
  pending_review: {
    label: "Pending review",
    badgeClassName:
      "bg-amber-500/10 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
    dotClassName: "bg-amber-600 dark:bg-amber-400",
  },
};

export const CORRECTION_REQUEST_STATUS_DISPLAY: Record<
  CorrectionRequestStatus,
  StatusDisplayMeta
> = {
  pending: {
    label: "Pending",
    badgeClassName:
      "bg-amber-500/10 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
    dotClassName: "bg-amber-600 dark:bg-amber-400",
  },
  applied: {
    label: "Applied",
    badgeClassName:
      "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    dotClassName: "bg-emerald-600 dark:bg-emerald-400",
  },
  dismissed: {
    label: "Dismissed",
    badgeClassName: "bg-muted text-muted-foreground",
    dotClassName: "bg-muted-foreground",
  },
};

export function getAttendanceMember(record: AttendanceSessionRecord) {
  return record.membership ?? record.scheduled_session?.membership ?? null;
}

export function getAttendanceMemberName(
  record: AttendanceSessionRecord,
): string {
  const member = getAttendanceMember(record);

  return member ? getMemberName(member) : "Unknown member";
}

export function getAttendanceMemberInitials(
  record: AttendanceSessionRecord,
): string {
  const member = getAttendanceMember(record);

  return member ? getMemberInitials(member) : "?";
}

export function getAttendanceMemberAvatarClass(
  record: AttendanceSessionRecord,
): string {
  const member = getAttendanceMember(record);

  return member ? getMemberAvatarClass(member) : "bg-muted-foreground";
}

export function getAttendanceMemberRoleLabel(
  record: AttendanceSessionRecord,
): string {
  const role = getAttendanceMember(record)?.role;

  if (role === "admin") return "Admin";
  if (role === "mentor") return "Mentor";
  if (role === "student") return "Student";

  return "Member";
}

export function getAttendanceTeamLabel(
  record: AttendanceSessionRecord,
): string {
  const member = getAttendanceMember(record);

  if (!member) {
    return "—";
  }

  const names = getMemberTeamNames(member);

  return names.length > 0 ? names.join(", ") : "—";
}

export function getAttendanceTimeZone(
  record: AttendanceSessionRecord,
  fallbackTimeZone: string | null,
): string | null {
  return record.scheduled_session?.timezone ?? fallbackTimeZone;
}

export function formatAttendanceDurationSeconds(
  seconds: number | null | undefined,
): string {
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 0) {
    return "—";
  }

  if (seconds === 0) {
    return "0m";
  }

  const totalMinutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  if (totalMinutes === 0) {
    return `${remainingSeconds}s`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${totalMinutes}m`;
  }

  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}

export function formatAttendanceLateSeconds(
  seconds: number | null | undefined,
): string {
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 0) {
    return "—";
  }

  if (seconds === 0) {
    return "0m";
  }

  const minutes = Math.ceil(seconds / 60);

  return `${minutes}m`;
}

export function formatAttendanceTimestamp(
  value: string | null | undefined,
  timeZone: string | null,
): string {
  const parsed = parseDateValue(value);

  if (!parsed) {
    return "—";
  }

  return `${formatShortDate(parsed, timeZone)}, ${formatClockTime(parsed, timeZone)}`;
}

export function formatAttendanceTimeOnly(
  value: string | null | undefined,
  timeZone: string | null,
): string {
  const parsed = parseDateValue(value);

  if (!parsed) {
    return "—";
  }

  return formatClockTime(parsed, timeZone);
}

export function formatAttendanceScheduledWindow(
  record: AttendanceSessionRecord,
  fallbackTimeZone: string | null,
): { dateLabel: string; rangeLabel: string } {
  const session = record.scheduled_session;
  const timeZone = getAttendanceTimeZone(record, fallbackTimeZone);

  if (!session) {
    return { dateLabel: "—", rangeLabel: "—" };
  }

  const rangeLabel =
    formatTimeRange(session.starts_at, session.ends_at, timeZone) ?? "—";
  const parsedStart = parseDateValue(session.starts_at);
  const dateLabel = parsedStart
    ? formatShortDate(parsedStart, timeZone)
    : session.local_date || "—";

  return { dateLabel, rangeLabel };
}

export function formatAttendanceSessionLengthMinutes(
  record: AttendanceSessionRecord,
): number | null {
  const session = record.scheduled_session;

  if (!session) {
    return null;
  }

  const start = parseDateValue(session.starts_at);
  const end = parseDateValue(session.ends_at);

  if (!start || !end) {
    return null;
  }

  const diffMinutes = Math.round((end.getTime() - start.getTime()) / 60_000);

  return diffMinutes > 0 ? diffMinutes : null;
}

export function getAttendanceLoadErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to view attendance records.";
    }

    if (error.status === 403) {
      return "You do not have permission to view these attendance records.";
    }

    if (error.status === 404) {
      return "This organization or attendance record could not be found.";
    }

    if (error.status === 422) {
      return "The attendance request could not be completed with the selected parameters.";
    }

    if (error.status === 429) {
      return "Too many requests were sent. Wait a moment and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return "We couldn't load attendance data. Check your connection and try again.";
}

export function getAttendanceActionErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to continue.";
    }

    if (error.status === 403) {
      return "You do not have permission to perform this action.";
    }

    if (error.status === 404) {
      return "The requested record could not be found. Refresh and try again.";
    }

    if (error.status === 429) {
      return "Too many requests were sent. Wait a moment and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return fallback;
}
