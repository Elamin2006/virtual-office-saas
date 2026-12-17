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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  ATTENDANCE_STATUSES,
  ATTENDANCE_STATUS_META,
  type StudentAttendanceRow,
} from "@/features/attendance/data/attendance-mock";
import {
  requestAttendanceEditSchema,
  type RequestAttendanceEditFormValues,
} from "@/features/attendance/schemas/request-attendance-edit.schema";

const STATUS_OPTIONS = ATTENDANCE_STATUSES.map((status) => ({
  value: status,
  label: ATTENDANCE_STATUS_META[status].label,
}));

interface AttendanceEditRequestDialogProps {
  row: StudentAttendanceRow;
  onClose: () => void;
  onSubmitted: (row: StudentAttendanceRow) => void;
}

export function AttendanceEditRequestDialog({
  row,
  onClose,
  onSubmitted,
}: AttendanceEditRequestDialogProps) {
  const form = useForm<RequestAttendanceEditFormValues>({
    resolver: zodResolver(requestAttendanceEditSchema),
    defaultValues: {
      requestedStatus: row.status,
      reason: "",
    },
  });

  const statusId = useId();
  const reasonId = useId();

  const errors = form.formState.errors;

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  function onSubmit(values: RequestAttendanceEditFormValues) {
    // Frontend demonstration only. No API request is performed and nothing is sent.
    console.info("Attendance edit request validated (demo only).", {
      member: row.name,
      requestedStatus: values.requestedStatus,
    });

    onSubmitted(row);
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle>Request an edit</DialogTitle>

          <DialogDescription className="mt-1.5">
            Ask an admin to review {row.name}&rsquo;s record. Admins make the
            change; requests are not applied automatically. Demo only — nothing
            is sent or saved.
          </DialogDescription>

          <Controller
            control={form.control}
            name="requestedStatus"
            render={({ field, fieldState }) => {
              const selected = STATUS_OPTIONS.find(
                (option) => option.value === field.value,
              );

              return (
                <Field data-invalid={fieldState.invalid} className="mt-6">
                  <FieldLabel htmlFor={statusId}>Requested status</FieldLabel>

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

          <Field data-invalid={Boolean(errors.reason)} className="mt-5">
            <FieldLabel htmlFor={reasonId}>Reason</FieldLabel>

            <textarea
              id={reasonId}
              rows={3}
              placeholder="Explain why this record should be reviewed."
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
              Send request
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
