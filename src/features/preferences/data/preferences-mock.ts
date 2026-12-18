import type { PreferencesFormValues } from "@/features/preferences/schemas/preferences.schema";

/**
 * Demonstration preferences only.
 *
 * These values mirror the reference design and are not read from or written to
 * a backend. Replace them when the preferences API is available.
 */
export const PREFERENCES_DEMO_DEFAULTS: PreferencesFormValues = {
  timezone: "Africa/Cairo (UTC+2)",
  gracePeriodMinutes: "10",
  heartbeatIntervalSeconds: "30",
  minimumAttendance: "80%",

  trackIdleTimeSeparately: true,
  allowBreaks: true,
  latenessAlertsForMentors: false,

  darkMode: true,
  arabicInterface: true,
  recordingConsentNotice: true,
  dailyEmailSummary: true,
  twoStepVerification: false,
};
