"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  ATTENDANCE_STATUS_DISPLAY,
  getAttendanceActionErrorMessage,
} from "@/features/attendance/lib/attendance-display";
import {
  liveCorrectionSchema,
  type LiveCorrectionFormValues,
} from "@/features/attendance/schemas/attendance.schema";
import {
  ATTENDANCE_CORRECTION_STATUSES,
  type AttendanceCorrectionStatus,
  type AttendanceStatus,
  type CreateAttendanceCorrectionPayload,
} from "@/features/attendance/types/attendance.types";
import { getFirstFieldError, isApiError } from "@/lib/api/errors";

const STATUS_OPTIONS = ATTENDANCE_CORRECTION_STATUSES.map((status) => ({
  value: status,
  label: ATTENDANCE_STATUS_DISPLAY[status].label,
}));

function getInitialCorrectionStatus(
  status: AttendanceStatus | null,
): AttendanceCorrectionStatus {
  if (
    status &&
    (ATTENDANCE_CORRECTION_STATUSES as readonly string[]).includes(status)
  ) {
    return status as AttendanceCorrectionStatus;
  }

  return "on_time";
}

interface LiveAttendanceCorrectionDialogProps {
  memberLabel: string;
  currentStatus: AttendanceStatus | null;
  currentCountedLateSeconds: number | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmitPayload: (
    payload: CreateAttendanceCorrectionPayload,
  ) => Promise<void>;
}

export function LiveAttendanceCorrectionDialog({
  memberLabel,
  currentStatus,
  currentCountedLateSeconds,
  isSubmitting,
  onClose,
  onSubmitPayload,
}: LiveAttendanceCorrectionDialogProps) {
  const [formError, setFormError] = useState<string | null>(null);

  const initialLateMinutes =
    currentCountedLateSeconds !== null && currentCountedLateSeconds >= 0
      ? String(Math.ceil(currentCountedLateSeconds / 60))
      : "";

  const form = useForm<LiveCorrectionFormValues>({
    resolver: zodResolver(liveCorrectionSchema),
    defaultValues: {
      status: getInitialCorrectionStatus(currentStatus),
      countedLateMinutes: initialLateMinutes,
      reason: "",
    },
  });

  const statusId = useId();
  const latenessId = useId();
  const reasonId = useId();

  const errors = form.formState.errors;
  const busy = isSubmitting || form.formState.isSubmitting;

  function handleOpenChange(open: boolean) {
    if (!open && !busy) {
      onClose();
    }
  }

  async function onSubmit(values: LiveCorrectionFormValues) {
    setFormError(null);

    const payload: CreateAttendanceCorrectionPayload = {
      status: values.status as AttendanceCorrectionStatus,
      reason: values.reason.trim(),
    };

    if (values.countedLateMinutes !== "") {
      payload.counted_late_minutes = Number(values.countedLateMinutes);
    }

    try {
      await onSubmitPayload(payload);
    } catch (error) {
      if (isApiError(error) && error.status === 422) {
        const statusErr = getFirstFieldError(error, "status");
        const lateErr = getFirstFieldError(error, "counted_late_minutes");
        const reasonErr = getFirstFieldError(error, "reason");

        if (statusErr) {
          form.setError("status", { type: "server", message: statusErr });
        }

        if (lateErr) {
          form.setError("countedLateMinutes", {
            type: "server",
            message: lateErr,
          });
        }

        if (reasonErr) {
          form.setError("reason", { type: "server", message: reasonErr });
        }

        if (!statusErr && !lateErr && !reasonErr) {
          setFormError(
            error.message || "Check the correction fields and try again.",
          );
        }

        return;
      }

      setFormError(
        getAttendanceActionErrorMessage(
          error,
          "We couldn't save this attendance correction. Please try again.",
        ),
      );
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle>Correct attendance record</DialogTitle>

          <DialogDescription className="mt-1.5">
            Update {memberLabel}&rsquo;s attendance status and optionally set
            counted lateness. A reason is required and the change is recorded in
            the audit trail. Manual corrections are not overwritten by
            recalculation.
          </DialogDescription>

          {formError ? (
            <p
              role="alert"
              className="body-xs-regular mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-destructive"
            >
              {formError}
            </p>
          ) : null}

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Controller
              control={form.control}
              name="status"
              render={({ field, fieldState }) => {
                const selected = STATUS_OPTIONS.find(
                  (option) => option.value === field.value,
                );

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={statusId}>Status</FieldLabel>

                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={(value) =>
                        field.onChange(typeof value === "string" ? value : "")
                      }
                      disabled={busy}
                    >
                      <SelectTrigger
                        id={statusId}
                        ref={field.ref}
                        onBlur={field.onBlur}
                        aria-invalid={fieldState.invalid}
                        className="h-10 w-full rounded-lg border-input"
                      >
                        <span>{selected?.label ?? "Select status"}</span>
                      </SelectTrigger>

                      <SelectContent>
                        {STATUS_OPTIONS.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <FieldError>{fieldState.error?.message}</FieldError>
                  </Field>
                );
              }}
            />

            <Controller
              control={form.control}
              name="countedLateMinutes"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={latenessId}>
                    Counted lateness (min, optional)
                  </FieldLabel>

                  <Input
                    id={latenessId}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={1440}
                    step={1}
                    disabled={busy}
                    placeholder="Keep current"
                    {...field}
                    aria-invalid={fieldState.invalid}
                    className="h-10 rounded-lg"
                  />

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              )}
            />
          </div>

          <Field data-invalid={Boolean(errors.reason)} className="mt-5">
            <FieldLabel htmlFor={reasonId}>Reason for correction</FieldLabel>

            <textarea
              id={reasonId}
              rows={3}
              maxLength={500}
              disabled={busy}
              placeholder="Explain what changed and why."
              aria-invalid={Boolean(errors.reason)}
              className="form-control body-md-regular h-auto! min-h-24 resize-y py-3"
              {...form.register("reason")}
            />

            <FieldError>{errors.reason?.message}</FieldError>
          </Field>

          <div className="mt-6 flex items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="48"
              disabled={busy}
              onClick={() => handleOpenChange(false)}
              className="h-10! w-auto! rounded-lg border-border px-5 text-sm! font-medium! text-foreground!"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              size="48"
              disabled={busy}
              className="h-10! w-auto! rounded-lg px-5 text-sm! font-medium!"
            >
              {busy ? "Saving…" : "Save correction"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
