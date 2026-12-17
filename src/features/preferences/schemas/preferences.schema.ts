import { z } from "zod";

const wholeNumberPattern = /^\d+$/;
const percentagePattern = /^\d{1,3}%?$/;

export const preferencesSchema = z.object({
  timezone: z
    .string()
    .trim()
    .min(1, "Enter a time zone.")
    .max(64, "Keep the time zone under 64 characters."),

  gracePeriodMinutes: z
    .string()
    .trim()
    .min(1, "Enter the grace period in minutes.")
    .regex(wholeNumberPattern, "Use whole minutes (0 or more)."),

  heartbeatIntervalSeconds: z
    .string()
    .trim()
    .min(1, "Enter the heartbeat interval in seconds.")
    .regex(wholeNumberPattern, "Use whole seconds (0 or more).")
    .refine((value) => Number(value) > 0, "Heartbeat interval must be greater than 0."),

  minimumAttendance: z
    .string()
    .trim()
    .min(1, "Enter a minimum attendance percentage.")
    .refine((value) => {
      if (!percentagePattern.test(value)) {
        return false;
      }

      return Number(value.replace("%", "")) <= 100;
    }, "Use a percentage from 0% to 100%."),

  trackIdleTimeSeparately: z.boolean(),
  allowBreaks: z.boolean(),
  latenessAlertsForMentors: z.boolean(),

  darkMode: z.boolean(),
  arabicInterface: z.boolean(),
  recordingConsentNotice: z.boolean(),
  dailyEmailSummary: z.boolean(),
  twoStepVerification: z.boolean(),
});

export type PreferencesFormValues = z.infer<typeof preferencesSchema>;
