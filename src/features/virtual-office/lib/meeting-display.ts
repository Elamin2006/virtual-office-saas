import {
  formatClockTime,
  formatShortDate,
  parseDateValue,
} from "@/features/dashboard/lib/dashboard-formatters";
import { isApiError } from "@/lib/api/errors";

export function getMeetingErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to use meeting controls.";
    }

    if (error.status === 403) {
      return "You do not have permission to perform this meeting action.";
    }

    if (error.status === 404) {
      return "This workspace or room could not be found.";
    }

    if (error.status === 422) {
      return "The meeting action could not be completed for this room.";
    }

    if (error.status === 429) {
      return "Too many requests. Wait a moment and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return fallback;
}

export function formatMeetingExpiry(
  expiresAt: string,
  timeZone?: string | null,
): string | null {
  const date = parseDateValue(expiresAt);

  if (!date) {
    return null;
  }

  return `${formatShortDate(date, timeZone)} · ${formatClockTime(date, timeZone)}`;
}

export function formatMeetingSources(sources: readonly string[]): string {
  const normalized = sources
    .map((source) => source.trim())
    .filter((source) => source.length > 0);

  return normalized.length > 0 ? normalized.join(", ") : "None";
}
