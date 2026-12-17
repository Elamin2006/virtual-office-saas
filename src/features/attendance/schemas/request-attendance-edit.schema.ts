import { z } from "zod";

import { ATTENDANCE_STATUSES } from "@/features/attendance/data/attendance-mock";

const statusValues: readonly string[] = ATTENDANCE_STATUSES;

export const requestAttendanceEditSchema = z.object({
  requestedStatus: z
    .string()
    .refine((value) => statusValues.includes(value), "Select a status."),

  reason: z
    .string()
    .trim()
    .min(10, "Give a reason of at least 10 characters.")
    .max(500, "Keep the reason under 500 characters."),
});

export type RequestAttendanceEditFormValues = z.infer<
  typeof requestAttendanceEditSchema
>;
