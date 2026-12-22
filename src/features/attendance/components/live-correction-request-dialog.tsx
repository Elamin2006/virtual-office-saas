"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { getAttendanceActionErrorMessage } from "@/features/attendance/lib/attendance-display";
import {
  liveCorrectionRequestSchema,
  type LiveCorrectionRequestFormValues,
} from "@/features/attendance/schemas/attendance.schema";
import { getFirstFieldError, isApiError } from "@/lib/api/errors";

interface LiveCorrectionRequestDialogProps {
  sessionSummary: string;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmitReason: (reason: string) => Promise<void>;
}

export function LiveCorrectionRequestDialog({
  sessionSummary,
  isSubmitting,
  onClose,
  onSubmitReason,
}: LiveCorrectionRequestDialogProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const reasonId = useId();

  const form = useForm<LiveCorrectionRequestFormValues>({
    resolver: zodResolver(liveCorrectionRequestSchema),
    defaultValues: { reason: "" },
  });

  const errors = form.formState.errors;
  const busy = isSubmitting || form.formState.isSubmitting;

  function handleOpenChange(open: boolean) {
    if (!open && !busy) {
      onClose();
    }
  }

  async function onSubmit(values: LiveCorrectionRequestFormValues) {
    setFormError(null);

    try {
      await onSubmitReason(values.reason.trim());
    } catch (error) {
      if (isApiError(error) && error.status === 422) {
        const reasonErr = getFirstFieldError(error, "reason");
        const sessionErr = getFirstFieldError(error, "attendance_session_id");

        if (reasonErr) {
          form.setError("reason", { type: "server", message: reasonErr });
          return;
        }

        if (sessionErr) {
          setFormError(sessionErr);
          return;
        }

        setFormError(error.message || "Check your request and try again.");
        return;
      }

      setFormError(
        getAttendanceActionErrorMessage(
          error,
          "We couldn't submit your review request. Please try again.",
        ),
      );
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle>Request attendance review</DialogTitle>

          <DialogDescription className="mt-1.5">
            Ask an organization admin to review your attendance record (
            {sessionSummary}). Admins decide whether to apply a correction or
            dismiss the request.
          </DialogDescription>

          {formError ? (
            <p
              role="alert"
              className="body-xs-regular mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-destructive"
            >
              {formError}
            </p>
          ) : null}

          <Field data-invalid={Boolean(errors.reason)} className="mt-5">
            <FieldLabel htmlFor={reasonId}>Reason for review</FieldLabel>

            <textarea
              id={reasonId}
              rows={3}
              maxLength={500}
              disabled={busy}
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
              {busy ? "Sending…" : "Submit request"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
