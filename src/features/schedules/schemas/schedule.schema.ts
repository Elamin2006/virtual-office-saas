import { z } from "zod";

import type {
  CreateSchedulePayload,
  ScheduleRecord,
  UpdateSchedulePayload,
} from "@/features/schedules/api/schedules-api";
import {
  isValidIanaTimeZone,
  parseDateStringParts,
} from "@/features/schedules/lib/schedule-display";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

function isValidDateString(value: string): boolean {
  return DATE_PATTERN.test(value) && parseDateStringParts(value) !== null;
}

function requiredDateString(label: string): z.ZodString {
  return z
    .string()
    .trim()
    .min(1, `Choose ${label}.`)
    .refine(isValidDateString, `Use a valid date for ${label}.`);
}

function optionalDateString(label: string): z.ZodString {
  return z
    .string()
    .trim()
    .refine(
      (value) => value.length === 0 || isValidDateString(value),
      `Use a valid date for ${label}, or leave it blank.`,
    );
}

function requiredTimeString(label: string): z.ZodString {
  return z.string().trim().regex(TIME_PATTERN, `Choose ${label}.`);
}

function wholeNumberString(
  label: string,
  minimum: number,
  maximum: number,
): z.ZodString {
  return z
    .string()
    .trim()
    .min(1, `Enter ${label}.`)
    .regex(/^\d+$/, `Use whole minutes for ${label}.`)
    .refine(
      (value) => {
        const numeric = Number(value);

        return numeric >= minimum && numeric <= maximum;
      },
      `Use ${minimum}–${maximum} minutes for ${label}.`,
    );
}

function optionalWholeNumberString(
  label: string,
  minimum: number,
  maximum: number,
): z.ZodString {
  return z
    .string()
    .trim()
    .refine(
      (value) => {
        if (value.length === 0) {
          return true;
        }

        if (!/^\d+$/.test(value)) {
          return false;
        }

        const numeric = Number(value);

        return numeric >= minimum && numeric <= maximum;
      },
      `Use ${minimum}–${maximum} minutes for ${label}, or leave it blank.`,
    );
}

export const scheduleFormSchema = z
  .object({
    mode: z.enum(["create", "edit"]),
    kind: z.enum(["weekly", "one_off"]),
    targetType: z.enum(["member", "team"]),
    membershipId: z.string(),
    teamId: z.string(),
    name: z
      .string()
      .trim()
      .min(1, "Enter a schedule name.")
      .max(120, "Name must be 120 characters or fewer."),
    days: z
      .array(z.number().int().min(1).max(7))
      .refine(
        (days) => new Set(days).size === days.length,
        "Choose each day only once.",
      ),
    startsOn: requiredDateString("a start date"),
    endsOn: optionalDateString("an end date"),
    startTime: requiredTimeString("a start time"),
    endTime: requiredTimeString("an end time"),
    timezone: z
      .string()
      .trim()
      .refine(
        (value) => isValidIanaTimeZone(value),
        "Use a valid IANA timezone, like Africa/Cairo, or leave it blank.",
      ),
    graceMinutes: wholeNumberString("grace period", 0, 240),
    minAttendanceMinutes: optionalWholeNumberString(
      "minimum attendance",
      1,
      1440,
    ),
    breakMinutes: wholeNumberString("break time", 0, 480),
    roomId: z.string(),
    reason: z
      .string()
      .trim()
      .max(500, "Reason must be 500 characters or fewer."),
  })
  .superRefine((values, context) => {
    if (values.mode === "create") {
      if (values.targetType === "member" && values.membershipId.length === 0) {
        context.addIssue({
          code: "custom",
          message: "Choose a member.",
          path: ["membershipId"],
        });
      }

      if (values.targetType === "team" && values.teamId.length === 0) {
        context.addIssue({
          code: "custom",
          message: "Choose a team.",
          path: ["teamId"],
        });
      }
    }

    if (values.kind === "weekly" && values.days.length === 0) {
      context.addIssue({
        code: "custom",
        message: "Select at least one day for a weekly schedule.",
        path: ["days"],
      });
    }

    if (values.endsOn.length > 0 && values.endsOn < values.startsOn) {
      context.addIssue({
        code: "custom",
        message: "End date must be on or after the start date.",
        path: ["endsOn"],
      });
    }

    if (values.startTime.length > 0 && values.endTime.length > 0) {
      if (values.endTime <= values.startTime) {
        context.addIssue({
          code: "custom",
          message: "End time must be after the start time.",
          path: ["endTime"],
        });
      }
    }
  });

export type ScheduleFormValues = z.infer<typeof scheduleFormSchema>;

export function createDefaultScheduleFormValues(
  todayDate: string,
  timeZone?: string | null,
): ScheduleFormValues {
  return {
    mode: "create",
    kind: "weekly",
    targetType: "member",
    membershipId: "",
    teamId: "",
    name: "",
    days: [],
    startsOn: todayDate,
    endsOn: "",
    startTime: "10:00",
    endTime: "11:00",
    timezone: timeZone ?? "",
    graceMinutes: "0",
    minAttendanceMinutes: "",
    breakMinutes: "0",
    roomId: "",
    reason: "",
  };
}

export function scheduleToFormValues(schedule: ScheduleRecord): ScheduleFormValues {
  return {
    mode: "edit",
    kind: schedule.kind,
    targetType: schedule.team && !schedule.membership ? "team" : "member",
    membershipId: schedule.membership?.id ?? "",
    teamId: schedule.team?.id ?? "",
    name: schedule.name,
    days: [...schedule.days],
    startsOn: schedule.starts_on,
    endsOn: schedule.ends_on ?? "",
    startTime: schedule.start_time,
    endTime: schedule.end_time,
    timezone: schedule.timezone ?? "",
    graceMinutes: String(schedule.grace_minutes),
    minAttendanceMinutes:
      typeof schedule.min_attendance_minutes === "number"
        ? String(schedule.min_attendance_minutes)
        : "",
    breakMinutes: String(schedule.break_minutes),
    roomId: schedule.room?.id ?? "",
    reason: "",
  };
}

export function scheduleFormValuesToCreatePayload(
  values: ScheduleFormValues,
): CreateSchedulePayload {
  const minAttendance = values.minAttendanceMinutes.trim();
  const timezone = values.timezone.trim();

  return {
    kind: values.kind,
    ...(values.targetType === "member"
      ? { membership_id: values.membershipId }
      : { team_id: values.teamId }),
    name: values.name.trim(),
    ...(values.kind === "weekly"
      ? { days: [...values.days].sort((a, b) => a - b) }
      : {}),
    starts_on: values.startsOn,
    ...(values.endsOn.length > 0 ? { ends_on: values.endsOn } : {}),
    start_time: values.startTime,
    end_time: values.endTime,
    timezone: timezone.length > 0 ? timezone : null,
    grace_minutes: Number(values.graceMinutes),
    min_attendance_minutes:
      minAttendance.length > 0 ? Number(minAttendance) : null,
    break_minutes: Number(values.breakMinutes),
    room_id: values.roomId.length > 0 ? values.roomId : null,
  };
}

export function scheduleFormValuesToUpdatePayload(
  schedule: ScheduleRecord,
  values: ScheduleFormValues,
): UpdateSchedulePayload {
  const minAttendance = values.minAttendanceMinutes.trim();
  const timezone = values.timezone.trim();
  const reason = values.reason.trim();

  return {
    scheduleId: schedule.id,
    name: values.name.trim(),
    ...(schedule.kind === "weekly"
      ? { days: [...values.days].sort((a, b) => a - b) }
      : {}),
    starts_on: values.startsOn,
    ends_on: values.endsOn.length > 0 ? values.endsOn : null,
    start_time: values.startTime,
    end_time: values.endTime,
    timezone: timezone.length > 0 ? timezone : null,
    grace_minutes: Number(values.graceMinutes),
    min_attendance_minutes:
      minAttendance.length > 0 ? Number(minAttendance) : null,
    break_minutes: Number(values.breakMinutes),
    room_id: values.roomId.length > 0 ? values.roomId : null,
    reason: reason.length > 0 ? reason : null,
  };
}
