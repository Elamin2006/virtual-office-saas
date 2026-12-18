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
  REPORT_PERIODS,
  REPORTS_DEMO_FORM_RECIPIENTS,
} from "@/features/reports/data/reports-mock";
import {
  emailScheduleSchema,
  parseRecipients,
  type EmailScheduleFormValues,
} from "@/features/reports/schemas/email-schedule.schema";
import { cn } from "@/lib/utils";

export interface EmailScheduleResult {
  frequencyLabel: string;
  recipientCount: number;
}

interface EmailScheduleDialogProps {
  onClose: () => void;
  onScheduled: (result: EmailScheduleResult) => void;
}

export function EmailScheduleDialog({
  onClose,
  onScheduled,
}: EmailScheduleDialogProps) {
  const form = useForm<EmailScheduleFormValues>({
    resolver: zodResolver(emailScheduleSchema),
    defaultValues: {
      // Demo draft mirrors the supplied design so the dialog is easy to preview.
      frequency: "",
      recipients: REPORTS_DEMO_FORM_RECIPIENTS,
    },
  });

  const frequencyId = useId();
  const recipientsId = useId();
  const frequencyErrorId = `${frequencyId}-error`;
  const recipientsErrorId = `${recipientsId}-error`;
  const recipientsHintId = `${recipientsId}-hint`;

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  function onSubmit(values: EmailScheduleFormValues) {
    const periodOption = REPORT_PERIODS.find(
      (option) => option.value === values.frequency,
    );

    if (!periodOption) {
      return;
    }

    const recipients = parseRecipients(values.recipients);

    // Frontend demonstration only. No email is scheduled and no API request is performed.
    onScheduled({
      frequencyLabel: periodOption.label,
      recipientCount: recipients.length,
    });
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle>Email schedule</DialogTitle>

          <DialogDescription className="mt-1.5">
            Send this report automatically.
          </DialogDescription>

          <Controller
            control={form.control}
            name="frequency"
            render={({ field, fieldState }) => {
              const selected = REPORT_PERIODS.find(
                (option) => option.value === field.value,
              );

              return (
                <Field data-invalid={fieldState.invalid} className="mt-6">
                  <FieldLabel htmlFor={frequencyId} className="sr-only">
                    Frequency
                  </FieldLabel>

                  <Select
                    name={field.name}
                    value={field.value === "" ? null : field.value}
                    onValueChange={(value) =>
                      field.onChange(typeof value === "string" ? value : "")
                    }
                  >
                    <SelectTrigger
                      id={frequencyId}
                      ref={field.ref}
                      onBlur={field.onBlur}
                      aria-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.invalid ? frequencyErrorId : undefined
                      }
                      className={cn(
                        "h-11! w-full rounded-lg border-input",
                        !selected && "text-muted-foreground",
                      )}
                    >
                      <span>{selected?.label ?? "Frequency"}</span>
                    </SelectTrigger>

                    <SelectContent>
                      {REPORT_PERIODS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FieldError id={frequencyErrorId}>
                    {fieldState.error?.message}
                  </FieldError>
                </Field>
              );
            }}
          />

          <Controller
            control={form.control}
            name="recipients"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="mt-4">
                <FieldLabel htmlFor={recipientsId}>Recipients</FieldLabel>

                <Input
                  {...field}
                  id={recipientsId}
                  type="text"
                  inputMode="email"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="name@example.com, ops@example.com"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? recipientsErrorId : recipientsHintId
                  }
                  className="h-11 rounded-lg border-input px-3.5"
                />

                <p id={recipientsHintId} className="sr-only">
                  Separate multiple email addresses with commas.
                </p>

                <FieldError id={recipientsErrorId}>
                  {fieldState.error?.message}
                </FieldError>
              </Field>
            )}
          />

          <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="48"
              onClick={() => handleOpenChange(false)}
              className="h-10! w-auto! rounded-lg border border-slate-300 px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
            >
              Close
            </Button>

            <Button
              type="submit"
              size="48"
              disabled={form.formState.isSubmitting}
              className="h-10! w-auto! rounded-lg px-5 text-base! font-medium!"
            >
              Schedule report
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
