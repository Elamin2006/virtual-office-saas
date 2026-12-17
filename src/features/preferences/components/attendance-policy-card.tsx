"use client";

import { useId } from "react";
import { Controller, type Control } from "react-hook-form";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PreferenceSwitchRow } from "@/features/preferences/components/preference-switch-row";
import type { PreferencesFormValues } from "@/features/preferences/schemas/preferences.schema";

const INPUT_CLASSES =
  "h-11 rounded-lg border-input bg-muted/60 px-3.5 focus-visible:bg-background";

const LABEL_CLASSES = "body-sm-regular font-normal! text-muted-foreground";

interface AttendancePolicyCardProps {
  control: Control<PreferencesFormValues>;
}

export function AttendancePolicyCard({ control }: AttendancePolicyCardProps) {
  const baseId = useId();

  const timezoneId = `${baseId}-timezone`;
  const gracePeriodId = `${baseId}-grace-period`;
  const heartbeatId = `${baseId}-heartbeat`;
  const minimumAttendanceId = `${baseId}-minimum-attendance`;
  const titleId = `${baseId}-title`;

  return (
    <section
      aria-labelledby={titleId}
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <h2
        id={titleId}
        className="text-base font-semibold tracking-tight text-foreground"
      >
        Attendance policy
      </h2>

      <div className="mt-4 grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <Controller
          control={control}
          name="timezone"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={timezoneId} className={LABEL_CLASSES}>
                Time zone
              </FieldLabel>

              <Input
                {...field}
                id={timezoneId}
                type="text"
                autoComplete="off"
                spellCheck={false}
                aria-invalid={fieldState.invalid}
                className={INPUT_CLASSES}
              />

              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />

        <Controller
          control={control}
          name="gracePeriodMinutes"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={gracePeriodId} className={LABEL_CLASSES}>
                Grace period (min)
              </FieldLabel>

              <Input
                {...field}
                id={gracePeriodId}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                aria-invalid={fieldState.invalid}
                className={INPUT_CLASSES}
              />

              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />

        <Controller
          control={control}
          name="heartbeatIntervalSeconds"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={heartbeatId} className={LABEL_CLASSES}>
                Heartbeat every (sec)
              </FieldLabel>

              <Input
                {...field}
                id={heartbeatId}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                aria-invalid={fieldState.invalid}
                className={INPUT_CLASSES}
              />

              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />

        <Controller
          control={control}
          name="minimumAttendance"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor={minimumAttendanceId}
                className={LABEL_CLASSES}
              >
                Minimum attendance
              </FieldLabel>

              <Input
                {...field}
                id={minimumAttendanceId}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                aria-invalid={fieldState.invalid}
                className={INPUT_CLASSES}
              />

              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />
      </div>

      <div className="mt-3">
        <Controller
          control={control}
          name="trackIdleTimeSeparately"
          render={({ field }) => (
            <PreferenceSwitchRow
              id={`${baseId}-track-idle`}
              name={field.name}
              label="Track idle time separately"
              description="Shown as idle, not absent"
              checked={field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />

        <Controller
          control={control}
          name="allowBreaks"
          render={({ field }) => (
            <PreferenceSwitchRow
              id={`${baseId}-allow-breaks`}
              name={field.name}
              label="Allow breaks"
              description="Members can start and end a break"
              checked={field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />

        <Controller
          control={control}
          name="latenessAlertsForMentors"
          render={({ field }) => (
            <PreferenceSwitchRow
              id={`${baseId}-lateness-alerts`}
              name={field.name}
              label="Lateness alerts for mentors"
              checked={field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
              className="last:pb-0"
            />
          )}
        />
      </div>
    </section>
  );
}
