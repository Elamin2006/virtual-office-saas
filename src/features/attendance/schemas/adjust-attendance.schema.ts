import { z } from "zod";

import { ATTENDANCE_STATUSES } from "@/features/attendance/data/attendance-mock";

const statusValues: readonly string[] = ATTENDANCE_STATUSES;

export const adjustAttendanceSchema = z.object({
  status: z
    .string()
    .refine((value) => statusValues.includes(value), "Select a status."),

  countedLatenessMin: z
    .string()
    .trim()
    .min(1, "Enter the counted lateness in minutes.")
    .regex(/^\d+$/, "Use whole minutes (0 or more).")
    .refine((value) => Number(value) <= 240, "Maximum 240 minutes."),

  reason: z
    .string()
    .trim()
    .min(10, "Give a reason of at least 10 characters.")
    .max(500, "Keep the reason under 500 characters."),
});

export type AdjustAttendanceFormValues = z.infer<typeof adjustAttendanceSchema>;
