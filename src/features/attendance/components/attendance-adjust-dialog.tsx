"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId } from "react";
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
  ATTENDANCE_STATUSES,
  ATTENDANCE_STATUS_META,
  type AttendanceRow,
} from "@/features/attendance/data/attendance-mock";
import {
  adjustAttendanceSchema,
  type AdjustAttendanceFormValues,
} from "@/features/attendance/schemas/adjust-attendance.schema";

const STATUS_OPTIONS = ATTENDANCE_STATUSES.map((status) => ({
  value: status,
  label: ATTENDANCE_STATUS_META[status].label,
}));

interface AttendanceAdjustDialogProps {
  row: AttendanceRow;
  onClose: () => void;
  onSubmitted: (row: AttendanceRow) => void;
}

export function AttendanceAdjustDialog({
  row,
  onClose,
  onSubmitted,
}: AttendanceAdjustDialogProps) {
  const form = useForm<AdjustAttendanceFormValues>({
    resolver: zodResolver(adjustAttendanceSchema),
    defaultValues: {
      status: row.status,
      countedLatenessMin: String(row.countedLatenessMin),
      reason: "",
    },
  });

  const statusId = useId();
  const latenessId = useId();
  const reasonId = useId();

  const errors = form.formState.errors;

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  function onSubmit(values: AdjustAttendanceFormValues) {
    // Frontend demonstration only. No API request is performed and nothing is saved.
    console.info("Attendance adjustment validated (demo only).", {
      member: row.name,
      status: values.status,
      countedLatenessMin: values.countedLatenessMin,
    });

    onSubmitted(row);
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle>Adjust attendance</DialogTitle>

          <DialogDescription className="mt-1.5">
            Correct {row.name}&rsquo;s record for today. Every adjustment needs
            a reason and is recorded in the audit trail. Demo only — changes are
            not saved.
          </DialogDescription>

          <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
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
              name="countedLatenessMin"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={latenessId}>
                    Counted lateness (minutes)
                  </FieldLabel>

                  <Input
                    id={latenessId}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={240}
                    step={1}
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
            <FieldLabel htmlFor={reasonId}>Reason for adjustment</FieldLabel>

            <textarea
              id={reasonId}
              rows={3}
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
              onClick={() => handleOpenChange(false)}
              className="h-10! w-auto! rounded-lg border-border px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              size="48"
              disabled={form.formState.isSubmitting}
              className="h-10! w-auto! rounded-lg px-5 text-base! font-medium!"
            >
              Save adjustment
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
