import { z } from "zod";

import { ATTENDANCE_CORRECTION_STATUSES } from "@/features/attendance/types/attendance.types";

const correctionStatusValues: readonly string[] = ATTENDANCE_CORRECTION_STATUSES;

/**
 * Schema for `POST /orgs/{organization}/attendance/{attendanceSession}/corrections`.
 * Constraints mirror the documented API contract:
 * - `status`: one of `on_time`, `late`, `absent`, `partial`, `excused`
 * - `counted_late_minutes`: optional integer 0–1440
 * - `reason`: required string, max 500 chars
 */
export const liveCorrectionSchema = z.object({
  status: z
    .string()
    .refine(
      (value) => correctionStatusValues.includes(value),
      "Select a valid attendance status.",
    ),

  countedLateMinutes: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^\d+$/.test(value),
      "Use whole minutes (0 or more).",
    )
    .refine(
      (value) => value === "" || Number(value) <= 1440,
      "Maximum 1440 minutes (24 hours).",
    ),

  reason: z
    .string()
    .trim()
    .min(1, "Give a reason for this correction.")
    .max(500, "Keep the reason under 500 characters."),
});

export type LiveCorrectionFormValues = z.infer<typeof liveCorrectionSchema>;

/**
 * Schema for `POST /orgs/{organization}/correction-requests`.
 * Constraints mirror the documented API contract:
 * - `reason`: required string, max 500 chars
 */
export const liveCorrectionRequestSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(1, "Explain why this attendance record should be reviewed.")
    .max(500, "Keep the reason under 500 characters."),
});

export type LiveCorrectionRequestFormValues = z.infer<
  typeof liveCorrectionRequestSchema
>;

/**
 * Schema for `POST /orgs/{organization}/correction-requests/{correctionRequest}/dismiss`.
 * Constraints mirror the documented API contract:
 * - `reason`: optional string, max 500 chars
 */
export const liveDismissCorrectionRequestSchema = z.object({
  reason: z
    .string()
    .trim()
    .max(500, "Keep the reason under 500 characters."),
});

export type LiveDismissCorrectionRequestFormValues = z.infer<
  typeof liveDismissCorrectionRequestSchema
>;
