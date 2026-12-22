import { formatTimeRange } from "@/features/dashboard/lib/dashboard-formatters";
import { getMemberName } from "@/features/members/lib/member-display";
import type {
  ExceptionKind,
  PaginationMeta,
  ScheduleExceptionRecord,
  ScheduleKind,
  ScheduleRecord,
  ScheduledSessionRecord,
  ScheduledSessionState,
} from "@/features/schedules/api/schedules-api";
import { getRoomName } from "@/features/workspaces/lib/workspace-display";
import { isApiError } from "@/lib/api/errors";

export const SCHEDULE_WEEKDAYS: ReadonlyArray<{
  value: number;
  shortLabel: string;
  longLabel: string;
}> = [
  { value: 1, shortLabel: "Mon", longLabel: "Monday" },
  { value: 2, shortLabel: "Tue", longLabel: "Tuesday" },
  { value: 3, shortLabel: "Wed", longLabel: "Wednesday" },
  { value: 4, shortLabel: "Thu", longLabel: "Thursday" },
  { value: 5, shortLabel: "Fri", longLabel: "Friday" },
  { value: 6, shortLabel: "Sat", longLabel: "Saturday" },
  { value: 7, shortLabel: "Sun", longLabel: "Sunday" },
];

export const SCHEDULE_TIMEZONE_SUGGESTIONS = [
  "Africa/Cairo",
  "Asia/Riyadh",
  "Europe/London",
  "UTC",
] as const;

export const SCHEDULE_KIND_LABELS: Record<ScheduleKind, string> = {
  weekly: "Weekly",
  one_off: "One-off",
};

export const EXCEPTION_KIND_LABELS: Record<ExceptionKind, string> = {
  holiday: "Holiday",
  leave: "Leave",
  absence: "Absence",
};

export const SCHEDULED_SESSION_STATE_META: Record<
  ScheduledSessionState,
  {
    label: string;
    badgeClassName: string;
    dotClassName: string;
  }
> = {
  scheduled: {
    label: "Scheduled",
    badgeClassName:
      "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
    dotClassName: "bg-blue-500 dark:bg-blue-400",
  },
  excused: {
    label: "Excused",
    badgeClassName:
      "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200",
    dotClassName: "bg-amber-500 dark:bg-amber-400",
  },
  cancelled: {
    label: "Cancelled",
    badgeClassName: "bg-muted text-muted-foreground",
    dotClassName: "bg-muted-foreground",
  },
};

interface DateParts {
  year: number;
  month: number;
  day: number;
}

const DATE_STRING_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

export function parseDateStringParts(value: string): DateParts | null {
  const match = DATE_STRING_PATTERN.exec(value);

  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    Number.isNaN(date.getTime()) ||
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

function toDateFromParts(parts: DateParts): Date {
  return new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
}

function toDateString(date: Date): string {
  return `${date.getUTCFullYear()}-${padTwo(date.getUTCMonth() + 1)}-${padTwo(
    date.getUTCDate(),
  )}`;
}

export function addDaysToDateString(value: string, days: number): string {
  const parts = parseDateStringParts(value);

  if (!parts) {
    return value;
  }

  const date = toDateFromParts(parts);
  date.setUTCDate(date.getUTCDate() + days);

  return toDateString(date);
}

/**
 * Returns the API weekday number for a `YYYY-MM-DD` date: 1 = Monday … 7 = Sunday.
 */
export function getWeekdayNumber(value: string): number | null {
  const parts = parseDateStringParts(value);

  if (!parts) {
    return null;
  }

  const weekday = toDateFromParts(parts).getUTCDay();

  return weekday === 0 ? 7 : weekday;
}

export interface ScheduleWeekDay {
  date: string;
  weekdayShort: string;
  dayNumber: string;
  isToday: boolean;
}

export interface ScheduleWeekRange {
  from: string;
  to: string;
  days: ScheduleWeekDay[];
}

/**
 * Builds a Monday–Sunday date range around `todayDate` (already resolved in
 * the applicable timezone). `weekOffset` 0 is the current week, -1 is last
 * week, and 1 is next week.
 */
export function getScheduleWeekRange(
  todayDate: string,
  weekOffset: number,
  todayLabelDate: string = todayDate,
): ScheduleWeekRange {
  const todayParts = parseDateStringParts(todayDate);
  const weekday = getWeekdayNumber(todayDate);

  if (!todayParts || !weekday) {
    return { from: todayDate, to: todayDate, days: [] };
  }

  const weekStart = addDaysToDateString(
    todayDate,
    -(weekday - 1) + weekOffset * 7,
  );

  const days: ScheduleWeekDay[] = Array.from({ length: 7 }, (_, index) => {
    const date = addDaysToDateString(weekStart, index);
    const parts = parseDateStringParts(date);
    const weekdayNumber = getWeekdayNumber(date) ?? 1;
    const weekdayShort =
      SCHEDULE_WEEKDAYS.find((item) => item.value === weekdayNumber)
        ?.shortLabel ?? "";

    return {
      date,
      weekdayShort,
      dayNumber: String(parts?.day ?? ""),
      isToday: date === todayLabelDate,
    };
  });

  return {
    from: weekStart,
    to: addDaysToDateString(weekStart, 6),
    days,
  };
}

export type ScheduledSessionsRange = "this-week" | "next-week" | "past";

export function getScheduledSessionsRange(
  todayDate: string,
  range: ScheduledSessionsRange,
): { from: string; to: string } {
  const thisWeek = getScheduleWeekRange(todayDate, 0);

  if (range === "this-week") {
    return { from: thisWeek.from, to: thisWeek.to };
  }

  if (range === "next-week") {
    const nextWeek = getScheduleWeekRange(todayDate, 1);

    return { from: nextWeek.from, to: nextWeek.to };
  }

  return {
    from: addDaysToDateString(thisWeek.from, -30),
    to: addDaysToDateString(thisWeek.from, -1),
  };
}

export function isValidIanaTimeZone(value: string): boolean {
  const trimmed = value.trim();

  if (trimmed.length === 0) {
    return true;
  }

  try {
    new Intl.DateTimeFormat("en-US", { timeZone: trimmed });

    return true;
  } catch {
    return false;
  }
}

export function formatDateString(
  value: string | null | undefined,
  options: { includeWeekday?: boolean; includeYear?: boolean } = {},
): string | null {
  if (!value) {
    return null;
  }

  const parts = parseDateStringParts(value);

  if (!parts) {
    return value;
  }

  try {
    return new Intl.DateTimeFormat("en-US", {
      weekday: options.includeWeekday ? "short" : undefined,
      month: "short",
      day: "numeric",
      year: options.includeYear === false ? undefined : "numeric",
      timeZone: "UTC",
    }).format(toDateFromParts(parts));
  } catch {
    return value;
  }
}

export function formatTimeValue(value: string): string {
  const match = /^(\d{2}):(\d{2})$/.exec(value);

  if (!match) {
    return value;
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return value;
  }

  const period = hours >= 12 ? "PM" : "AM";
  const hours12 = hours % 12 === 0 ? 12 : hours % 12;

  return `${hours12}:${padTwo(minutes)} ${period}`;
}

export function formatScheduleTimeRange(start: string, end: string): string {
  if (start.length === 0 || end.length === 0) {
    return "—";
  }

  return `${formatTimeValue(start)} – ${formatTimeValue(end)}`;
}

export function formatScheduleDays(days: readonly number[]): string {
  const uniqueSorted = Array.from(
    new Set(
      days.filter(
        (day) => Number.isInteger(day) && day >= 1 && day <= 7,
      ),
    ),
  ).sort((first, second) => first - second);

  if (uniqueSorted.length === 0) {
    return "—";
  }

  if (uniqueSorted.length === 7) {
    return "Every day";
  }

  return uniqueSorted
    .map(
      (day) =>
        SCHEDULE_WEEKDAYS.find((item) => item.value === day)?.shortLabel ??
        String(day),
    )
    .join(", ");
}

export function getScheduleTarget(
  schedule: Pick<ScheduleRecord, "membership" | "team">,
): { kind: "member" | "team" | "none"; label: string } {
  if (schedule.membership) {
    return { kind: "member", label: getMemberName(schedule.membership) };
  }

  if (schedule.team) {
    const name = schedule.team.name.trim();

    return {
      kind: "team",
      label: name.length > 0 ? name : "Untitled team",
    };
  }

  return { kind: "none", label: "No target" };
}

export function getScheduleRoomLabel(schedule: Pick<ScheduleRecord, "room">): string {
  return schedule.room ? getRoomName(schedule.room) : "No room";
}

export function getScheduleTimeZone(
  scheduleTimeZone: string | null,
  fallbackTimeZone: string | null,
): string | null {
  const trimmed = scheduleTimeZone?.trim();

  if (trimmed && trimmed.length > 0) {
    return trimmed;
  }

  const fallback = fallbackTimeZone?.trim();

  return fallback && fallback.length > 0 ? fallback : null;
}

export function formatScheduleTimeZoneLabel(
  scheduleTimeZone: string | null,
  fallbackTimeZone: string | null,
): string {
  const resolved = getScheduleTimeZone(scheduleTimeZone, fallbackTimeZone);

  return resolved ?? "Local time";
}

export function formatScheduleDateRange(
  schedule: Pick<ScheduleRecord, "starts_on" | "ends_on">,
): string {
  const startsOn = formatDateString(schedule.starts_on);

  if (!startsOn) {
    return "—";
  }

  if (schedule.ends_on) {
    const endsOn = formatDateString(schedule.ends_on, { includeYear: false });

    return endsOn ? `${startsOn} – ${endsOn}` : startsOn;
  }

  return `${startsOn} · No end date`;
}

export function formatSchedulePolicySummary(
  schedule: Pick<
    ScheduleRecord,
    "grace_minutes" | "min_attendance_minutes" | "break_minutes"
  >,
): string {
  const parts = [`${schedule.grace_minutes} min grace`];

  if (typeof schedule.min_attendance_minutes === "number") {
    parts.push(`${schedule.min_attendance_minutes} min minimum attendance`);
  }

  parts.push(`${schedule.break_minutes} min break`);

  return parts.join(" · ");
}

export function formatExceptionDateRange(
  exception: Pick<ScheduleExceptionRecord, "starts_on" | "ends_on">,
): string {
  const startsOn = formatDateString(exception.starts_on);

  if (!startsOn) {
    return "—";
  }

  if (exception.ends_on && exception.ends_on !== exception.starts_on) {
    const endsOn = formatDateString(exception.ends_on, { includeYear: false });

    return endsOn ? `${startsOn} – ${endsOn}` : startsOn;
  }

  return startsOn;
}

export function formatScheduledSessionDate(
  session: Pick<ScheduledSessionRecord, "local_date" | "starts_at" | "timezone">,
  fallbackTimeZone: string | null = null,
): string {
  if (session.local_date.length > 0) {
    const formatted = formatDateString(session.local_date, {
      includeWeekday: true,
    });

    if (formatted) {
      return formatted;
    }
  }

  if (session.starts_at.length > 0) {
    const date = new Date(session.starts_at);

    if (!Number.isNaN(date.getTime())) {
      const timeZone = getScheduleTimeZone(session.timezone, fallbackTimeZone);

      try {
        return new Intl.DateTimeFormat("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
          ...(timeZone ? { timeZone } : {}),
        }).format(date);
      } catch {
        // Fall back to the browser timezone.
      }

      return new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(date);
    }
  }

  return "Date unavailable";
}

export function formatScheduledSessionTime(
  session: Pick<ScheduledSessionRecord, "starts_at" | "ends_at" | "timezone">,
  fallbackTimeZone: string | null = null,
): string {
  const timeZone = getScheduleTimeZone(session.timezone, fallbackTimeZone);
  const range = formatTimeRange(session.starts_at, session.ends_at, timeZone);

  return range ?? "Time unavailable";
}

export interface SessionPolicyEntry {
  label: string;
  value: string;
}

/**
 * The session policy payload shape is not documented in detail, but schedule
 * policies use these documented keys. Only show values that are present.
 */
export function getSessionPolicyEntries(
  policy: Record<string, unknown> | null,
): SessionPolicyEntry[] {
  if (!policy) {
    return [];
  }

  const entries: SessionPolicyEntry[] = [];

  if (typeof policy.grace_minutes === "number") {
    entries.push({
      label: "Grace period",
      value: `${policy.grace_minutes} min`,
    });
  }

  if (typeof policy.min_attendance_minutes === "number") {
    entries.push({
      label: "Minimum attendance",
      value: `${policy.min_attendance_minutes} min`,
    });
  }

  if (typeof policy.break_minutes === "number") {
    entries.push({
      label: "Break",
      value: `${policy.break_minutes} min`,
    });
  }

  if (Array.isArray(policy.breaks)) {
    const breaks = policy.breaks
      .filter(
        (item): item is { start: string; end: string } =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as { start?: unknown }).start === "string" &&
          typeof (item as { end?: unknown }).end === "string",
      )
      .map(
        (item) => `${formatTimeValue(item.start)} – ${formatTimeValue(item.end)}`,
      );

    if (breaks.length > 0) {
      entries.push({ label: "Breaks", value: breaks.join(", ") });
    }
  }

  return entries;
}

export function formatPaginationRange(
  meta: PaginationMeta,
  itemCount: number,
  singular: string,
  plural: string,
): string {
  if (meta.total === 0) {
    return `No ${plural}`;
  }

  const noun = meta.total === 1 ? singular : plural;

  if (
    typeof meta.from === "number" &&
    typeof meta.to === "number" &&
    meta.from <= meta.to
  ) {
    return `Showing ${meta.from}–${meta.to} of ${meta.total} ${noun}`;
  }

  if (itemCount > 0) {
    return `Showing ${itemCount} of ${meta.total} ${noun}`;
  }

  return `${meta.total} ${noun}`;
}

export function getSchedulesLoadErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to view organization schedules.";
    }

    if (error.status === 403) {
      return "You do not have permission to view organization schedules. Only organization admins can access the schedule list and exceptions.";
    }

    if (error.status === 404) {
      return "This organization or schedule could not be found, or it is no longer available to your account.";
    }

    if (error.status === 422) {
      return "The schedule filters are not valid. Reset the filters and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return "We couldn't load schedules. Check your connection and try again.";
}

export function getSchedulesActionErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to continue.";
    }

    if (error.status === 403) {
      return "You do not have permission to manage schedules.";
    }

    if (error.status === 404) {
      return "That schedule could not be found. Refresh the list and try again.";
    }

    if (error.status === 422) {
      const firstFieldError = Object.values(error.errors)[0]?.[0];

      if (firstFieldError) {
        return firstFieldError;
      }

      if (error.message.trim().length > 0) {
        return error.message;
      }
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return fallback;
}

export function getExceptionsLoadErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to view schedule exceptions.";
    }

    if (error.status === 403) {
      return "You do not have permission to view schedule exceptions. Only organization admins can access exceptions.";
    }

    if (error.status === 404) {
      return "This organization could not be found, or it is no longer available to your account.";
    }

    if (error.status === 422) {
      return "The exception filters are not valid. Adjust the date range and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return "We couldn't load schedule exceptions. Check your connection and try again.";
}

export function getSessionsLoadErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to view scheduled sessions.";
    }

    if (error.status === 403) {
      return "You do not have permission to view scheduled sessions.";
    }

    if (error.status === 404) {
      return "This organization could not be found, or it is no longer available to your account.";
    }

    if (error.status === 422) {
      return "The selected date range or filters are not valid. Adjust them and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return "We couldn't load scheduled sessions. Check your connection and try again.";
}

export function getSessionDetailErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to view this session.";
    }

    if (error.status === 403) {
      return "You do not have permission to view this session.";
    }

    if (error.status === 404) {
      return "This scheduled session could not be found, or it is no longer available to your account.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return "We couldn't load this scheduled session. Check your connection and try again.";
}

export function formatBytes(bytes: number | null | undefined): string | null {
  if (typeof bytes !== "number" || !Number.isFinite(bytes) || bytes <= 0) {
    return null;
  }

  if (bytes < 1024) {
    return `${bytes} B`;
  }

  const units = ["KB", "MB", "GB", "TB"];
  let value = bytes / 1024;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value >= 10 ? value.toFixed(0) : value.toFixed(1)} ${
    units[unitIndex]
  }`;
}
