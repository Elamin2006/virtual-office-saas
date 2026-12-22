import { z } from "zod";

import type { CreateScheduleExceptionPayload } from "@/features/schedules/api/schedules-api";
import { parseDateStringParts } from "@/features/schedules/lib/schedule-display";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidDateString(value: string): boolean {
  return DATE_PATTERN.test(value) && parseDateStringParts(value) !== null;
}

export const scheduleExceptionSchema = z
  .object({
    kind: z.enum(["holiday", "leave", "absence"]),
    membershipId: z.string(),
    startsOn: z
      .string()
      .trim()
      .min(1, "Choose a start date.")
      .refine(isValidDateString, "Use a valid start date."),
    endsOn: z
      .string()
      .trim()
      .min(1, "Choose an end date.")
      .refine(isValidDateString, "Use a valid end date."),
    reason: z
      .string()
      .trim()
      .max(500, "Reason must be 500 characters or fewer."),
  })
  .superRefine((values, context) => {
    if (values.kind !== "holiday" && values.membershipId.length === 0) {
      context.addIssue({
        code: "custom",
        message: "Choose a member for leave or absence.",
        path: ["membershipId"],
      });
    }

    if (values.endsOn < values.startsOn) {
      context.addIssue({
        code: "custom",
        message: "End date must be on or after the start date.",
        path: ["endsOn"],
      });
    }
  });

export type ScheduleExceptionFormValues = z.infer<
  typeof scheduleExceptionSchema
>;

export function createDefaultExceptionFormValues(
  todayDate: string,
): ScheduleExceptionFormValues {
  return {
    kind: "holiday",
    membershipId: "",
    startsOn: todayDate,
    endsOn: todayDate,
    reason: "",
  };
}

export function exceptionFormValuesToPayload(
  values: ScheduleExceptionFormValues,
): CreateScheduleExceptionPayload {
  const reason = values.reason.trim();

  return {
    kind: values.kind,
    membership_id:
      values.kind === "holiday" || values.membershipId.length === 0
        ? null
        : values.membershipId,
    starts_on: values.startsOn,
    ends_on: values.endsOn,
    reason: reason.length > 0 ? reason : null,
  };
}
