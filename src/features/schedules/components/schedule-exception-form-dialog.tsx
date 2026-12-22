"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useId, useState } from "react";
import {
  Controller,
  useForm,
  useWatch,
  type FieldPath,
} from "react-hook-form";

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
import { getMemberName } from "@/features/members/lib/member-display";
import type { CreateScheduleExceptionPayload } from "@/features/schedules/api/schedules-api";
import { useScheduleMemberOptions } from "@/features/schedules/hooks/use-schedules";
import { EXCEPTION_KIND_LABELS } from "@/features/schedules/lib/schedule-display";
import {
  createDefaultExceptionFormValues,
  exceptionFormValuesToPayload,
  scheduleExceptionSchema,
  type ScheduleExceptionFormValues,
} from "@/features/schedules/schemas/schedule-exception.schema";
import { isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const API_FIELD_TO_FORM_FIELD: Readonly<
  Record<string, FieldPath<ScheduleExceptionFormValues>>
> = {
  kind: "kind",
  membership_id: "membershipId",
  starts_on: "startsOn",
  ends_on: "endsOn",
  reason: "reason",
};

interface ScheduleExceptionFormDialogProps {
  organizationId: string;
  todayDate: string;
  onClose: () => void;
  onCreate: (payload: CreateScheduleExceptionPayload) => Promise<void>;
}

export function ScheduleExceptionFormDialog({
  organizationId,
  todayDate,
  onClose,
  onCreate,
}: ScheduleExceptionFormDialogProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const titleId = useId();
  const memberId = useId();
  const startsOnId = useId();
  const endsOnId = useId();
  const reasonId = useId();

  const form = useForm<ScheduleExceptionFormValues>({
    resolver: zodResolver(scheduleExceptionSchema),
    defaultValues: createDefaultExceptionFormValues(todayDate),
  });

  const kind = useWatch({ control: form.control, name: "kind" });
  const membershipId = useWatch({
    control: form.control,
    name: "membershipId",
  });
  const errors = form.formState.errors;
  const isSubmitting = form.formState.isSubmitting;

  const memberOptionsQuery = useScheduleMemberOptions(organizationId, true);
  const members = memberOptionsQuery.data ?? [];
  const selectedMember =
    members.find((member) => member.id === membershipId) ?? null;

  function handleOpenChange(open: boolean) {
    if (!open && !isSubmitting) {
      onClose();
    }
  }

  function applyServerErrors(error: unknown) {
    if (!isApiError(error)) {
      setFormError(
        "We couldn't save the exception. Check your connection and try again.",
      );
      return;
    }

    let hasFieldError = false;
    let hasUnmappedError = false;

    for (const [apiField, messages] of Object.entries(error.errors)) {
      const message = messages[0];

      if (!message) {
        continue;
      }

      const baseField = apiField.split(".")[0] ?? apiField;
      const formField = API_FIELD_TO_FORM_FIELD[baseField];

      if (!formField) {
        hasUnmappedError = true;
        continue;
      }

      hasFieldError = true;
      form.setError(formField, { type: "server", message });
    }

    if (!hasFieldError || hasUnmappedError) {
      setFormError(
        !hasFieldError
          ? error.message.trim().length > 0
            ? error.message
            : "We couldn't save the exception. Please try again."
          : "Some exception fields could not be saved. Review the highlighted fields and try again.",
      );
    }
  }

  async function handleSubmit(values: ScheduleExceptionFormValues) {
    if (isSubmitting) {
      return;
    }

    setFormError(null);
    form.clearErrors();

    try {
      await onCreate(exceptionFormValuesToPayload(values));
    } catch (error) {
      applyServerErrors(error);
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <form noValidate onSubmit={form.handleSubmit(handleSubmit)}>
          <DialogTitle id={titleId} className="text-heading-24">
            New exception
          </DialogTitle>

          <DialogDescription className="mt-1.5">
            Exceptions mark affected scheduled sessions as excused for the chosen
            dates. Attendance outcomes are calculated separately.
          </DialogDescription>

          {formError ? (
            <p
              role="alert"
              className="body-sm-medium mt-4 rounded-lg bg-destructive/10 px-3.5 py-3 text-destructive"
            >
              {formError}
            </p>
          ) : null}

          <Controller
            control={form.control}
            name="kind"
            render={({ field, fieldState }) => (
              <Field className="mt-6" data-invalid={fieldState.invalid}>
                <FieldLabel className="mb-1.5">Exception type</FieldLabel>

                <div
                  role="group"
                  aria-label="Exception type"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-muted/40 p-1"
                >
                  {(
                    [
                      { value: "holiday", label: EXCEPTION_KIND_LABELS.holiday },
                      { value: "leave", label: EXCEPTION_KIND_LABELS.leave },
                      { value: "absence", label: EXCEPTION_KIND_LABELS.absence },
                    ] as const
                  ).map((option) => {
                    const isActive = field.value === option.value;

                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => {
                          field.onChange(option.value);

                          if (option.value === "holiday") {
                            form.setValue("membershipId", "");
                          }
                        }}
                        className={cn(
                          "body-sm-medium rounded-lg px-4 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]",
                          isActive
                            ? "bg-card text-foreground shadow-sm"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground",
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>

                <p className="body-xs-regular mt-1.5 text-muted-foreground">
                  {kind === "holiday"
                    ? "Applies organization-wide across all schedules."
                    : "Applies to the selected member only."}
                </p>

                <FieldError>{fieldState.error?.message}</FieldError>
              </Field>
            )}
          />

          {kind !== "holiday" ? (
            <Controller
              control={form.control}
              name="membershipId"
              render={({ field, fieldState }) => (
                <Field className="mt-4" data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={memberId}>Member</FieldLabel>

                  <Select
                    name={field.name}
                    value={field.value === "" ? null : field.value}
                    disabled={memberOptionsQuery.isPending}
                    onValueChange={(value) =>
                      field.onChange(typeof value === "string" ? value : "")
                    }
                  >
                    <SelectTrigger
                      id={memberId}
                      ref={field.ref}
                      onBlur={field.onBlur}
                      aria-invalid={fieldState.invalid}
                      aria-busy={memberOptionsQuery.isPending}
                      className={cn(
                        "h-11! w-full rounded-lg border-input",
                        !selectedMember && "text-muted-foreground",
                      )}
                    >
                      <span>
                        {memberOptionsQuery.isPending
                          ? "Loading members…"
                          : selectedMember
                            ? getMemberName(selectedMember)
                            : "Select a member"}
                      </span>
                    </SelectTrigger>

                    <SelectContent>
                      {members.map((member) => (
                        <SelectItem key={member.id} value={member.id}>
                          {getMemberName(member)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {memberOptionsQuery.isError ? (
                    <p
                      role="status"
                      className="body-xs-regular mt-1.5 text-muted-foreground"
                    >
                      Members could not be loaded. Close this dialog and try
                      again.
                    </p>
                  ) : null}

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              )}
            />
          ) : null}

          <div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">
            <Controller
              control={form.control}
              name="startsOn"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={startsOnId}>Start date</FieldLabel>

                  <Input
                    id={startsOnId}
                    type="date"
                    {...field}
                    aria-invalid={fieldState.invalid}
                    className="h-11! rounded-lg"
                  />

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="endsOn"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={endsOnId}>End date</FieldLabel>

                  <Input
                    id={endsOnId}
                    type="date"
                    {...field}
                    aria-invalid={fieldState.invalid}
                    className="h-11! rounded-lg"
                  />

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              )}
            />
          </div>

          <Field className="mt-4" data-invalid={Boolean(errors.reason)}>
            <FieldLabel htmlFor={reasonId}>Reason (optional)</FieldLabel>

            <textarea
              id={reasonId}
              rows={3}
              maxLength={500}
              placeholder="Add context for this exception."
              aria-invalid={Boolean(errors.reason)}
              className="form-control body-md-regular h-auto! min-h-24 resize-y py-3"
              {...form.register("reason")}
            />

            <FieldError>{errors.reason?.message}</FieldError>
          </Field>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="48"
              disabled={isSubmitting}
              onClick={() => handleOpenChange(false)}
              className="h-10! w-auto! rounded-lg border-border px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              size="48"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className="h-10! w-auto! rounded-lg px-5 text-base! font-medium! disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle aria-hidden="true" className="animate-spin" />
                  Creating…
                </>
              ) : (
                "Create exception"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
