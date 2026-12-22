import { isApiError } from "@/lib/api/errors";

const AVATAR_TONES = [
  "purple",
  "blue",
  "cyan",
  "green",
  "teal",
  "orange",
] as const;

function padDatePart(value: number): string {
  return String(value).padStart(2, "0");
}

function formatInTimeZone(
  date: Date,
  options: Intl.DateTimeFormatOptions,
  timeZone?: string | null,
): string {
  if (timeZone) {
    try {
      return new Intl.DateTimeFormat("en-US", {
        ...options,
        timeZone,
      }).format(date);
    } catch {
      // Fall back to the browser timezone when the IANA name is invalid.
    }
  }

  return new Intl.DateTimeFormat("en-US", options).format(date);
}

export function parseDateValue(value: string | null | undefined): Date | null {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Returns a `YYYY-MM-DD` date string in the organization timezone. This is
 * used as the `from`/`to` date filter for documented date-range endpoints.
 */
export function getDateStringInTimeZone(
  date: Date = new Date(),
  timeZone?: string | null,
): string {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  };

  if (timeZone) {
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        ...options,
        timeZone,
      }).formatToParts(date);

      const year = parts.find((part) => part.type === "year")?.value;
      const month = parts.find((part) => part.type === "month")?.value;
      const day = parts.find((part) => part.type === "day")?.value;

      if (year && month && day) {
        return `${year}-${month}-${day}`;
      }
    } catch {
      // Fall back to the browser timezone when the IANA name is invalid.
    }
  }

  return `${date.getFullYear()}-${padDatePart(date.getMonth() + 1)}-${padDatePart(
    date.getDate(),
  )}`;
}

export function formatLongDate(
  date: Date = new Date(),
  timeZone?: string | null,
): string {
  return formatInTimeZone(
    date,
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    },
    timeZone,
  );
}

export function formatShortDate(
  date: Date,
  timeZone?: string | null,
): string {
  return formatInTimeZone(
    date,
    {
      month: "short",
      day: "numeric",
    },
    timeZone,
  );
}

export function formatClockTime(
  date: Date,
  timeZone?: string | null,
): string {
  return formatInTimeZone(
    date,
    {
      hour: "numeric",
      minute: "2-digit",
    },
    timeZone,
  );
}

export function formatTimeRange(
  startsAt: string | null | undefined,
  endsAt: string | null | undefined,
  timeZone?: string | null,
): string | null {
  const start = parseDateValue(startsAt);
  const end = parseDateValue(endsAt);

  if (start && end) {
    return `${formatClockTime(start, timeZone)} – ${formatClockTime(end, timeZone)}`;
  }

  if (start) {
    return formatClockTime(start, timeZone);
  }

  return null;
}

export function formatDuration(
  durationSeconds: number | null | undefined,
): string | null {
  if (
    typeof durationSeconds !== "number" ||
    !Number.isFinite(durationSeconds) ||
    durationSeconds <= 0
  ) {
    return null;
  }

  const totalMinutes = Math.max(1, Math.round(durationSeconds / 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${totalMinutes}m`;
  }

  if (minutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${minutes}m`;
}

export function formatPresenceStatus(
  status: string | null | undefined,
): string {
  const trimmed = status?.trim();

  if (!trimmed) {
    return "";
  }

  const normalized = trimmed.replaceAll("_", " ");

  return `${normalized.charAt(0).toUpperCase()}${normalized.slice(1)}`;
}

export function getPresenceAvatarTone(seed: string): string {
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash + seed.charCodeAt(index)) % AVATAR_TONES.length;
  }

  return AVATAR_TONES[hash];
}

export function formatStartsIn(minutesUntilStart: number): string {
  const safeMinutes = Math.max(0, minutesUntilStart);

  if (safeMinutes < 1) {
    return "in less than a minute";
  }

  if (safeMinutes < 60) {
    return `in ${safeMinutes} min`;
  }

  const hours = Math.floor(safeMinutes / 60);
  const minutes = safeMinutes % 60;

  return minutes > 0 ? `in ${hours}h ${minutes}m` : `in ${hours}h`;
}

export function getTimeOfDayGreetingInTimeZone(
  date: Date = new Date(),
  timeZone?: string | null,
): string {
  let hour = date.getHours();

  if (timeZone) {
    try {
      const hourPart = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        hour12: false,
        timeZone,
      })
        .formatToParts(date)
        .find((part) => part.type === "hour")?.value;

      const parsedHour = hourPart ? Number.parseInt(hourPart, 10) : Number.NaN;

      if (Number.isFinite(parsedHour)) {
        // `hour12: false` can format midnight as 24 in some environments.
        hour = parsedHour % 24;
      }
    } catch {
      // Fall back to the browser timezone when the IANA name is invalid.
    }
  }

  if (hour < 12) {
    return "Good morning";
  }

  if (hour < 18) {
    return "Good afternoon";
  }

  return "Good evening";
}

export function getSafeExternalUrl(value: string | null | undefined): string | null {
  const trimmed = value?.trim();

  if (!trimmed) {
    return null;
  }

  try {
    const url = new URL(trimmed);

    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

export function getDashboardErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to load dashboard data.";
    }

    if (error.status === 403) {
      return "You do not have permission to view this dashboard data.";
    }

    if (error.status === 404) {
      return "This organization's data could not be found.";
    }

    if (error.status === 422) {
      return "The dashboard request could not be completed with the selected filters.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return fallback;
}
