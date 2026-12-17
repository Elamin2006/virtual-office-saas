import { z } from "zod";

import {
  SCHEDULE_ASSIGNMENT_OPTIONS,
  SCHEDULE_DAY_KEYS,
  SCHEDULE_TIMEZONE_OPTIONS,
} from "@/features/schedules/data/schedule-mock";

const assignmentValues: readonly string[] = SCHEDULE_ASSIGNMENT_OPTIONS.map(
  (option) => option.value,
);

const timezoneValues: readonly string[] = SCHEDULE_TIMEZONE_OPTIONS.map(
  (option) => option.value,
);

const dayValues: readonly string[] = SCHEDULE_DAY_KEYS;

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

/**
 * Weekly schedule draft validation.
 *
 * Overnight sessions are intentionally rejected: the reference design and the
 * current schedule grid describe same-day start/end times only.
 */
export const createScheduleSchema = z
  .object({
    assignment: z
      .string()
      .refine(
        (value) => assignmentValues.includes(value),
        "Choose a member or team.",
      ),

    startTime: z.string().regex(TIME_PATTERN, "Choose a start time."),

    endTime: z.string().regex(TIME_PATTERN, "Choose an end time."),

    gracePeriod: z
      .string()
      .trim()
      .min(1, "Enter the grace period in minutes.")
      .regex(/^\d+$/, "Use whole minutes (0 or more).")
      .refine((value) => Number(value) <= 120, "Maximum 120 minutes."),

    timezone: z
      .string()
      .refine((value) => timezoneValues.includes(value), "Select a timezone."),

    days: z
      .array(z.string())
      .min(1, "Select at least one day.")
      .refine(
        (days) => days.every((day) => dayValues.includes(day)),
        "Choose valid days.",
      ),
  })
  .refine((values) => values.startTime < values.endTime, {
    message: "End time must be after the start time.",
    path: ["endTime"],
  });

export type CreateScheduleFormValues = z.infer<typeof createScheduleSchema>;
