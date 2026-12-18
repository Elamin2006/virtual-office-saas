"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Minus, Plus } from "lucide-react";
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
  SCHEDULE_ASSIGNMENT_OPTIONS,
  SCHEDULE_DAY_KEYS,
  SCHEDULE_DAY_LABELS,
  SCHEDULE_TIMEZONE_OPTIONS,
} from "@/features/schedules/data/schedule-mock";
import {
  createScheduleSchema,
  type CreateScheduleFormValues,
} from "@/features/schedules/schemas/create-schedule.schema";
import { cn } from "@/lib/utils";

const GRACE_MIN = 0;
const GRACE_MAX = 120;
const GRACE_STEP = 5;

interface CreateScheduleDialogProps {
  onClose: () => void;
  onSubmitted: () => void;
}

export function CreateScheduleDialog({
  onClose,
  onSubmitted,
}: CreateScheduleDialogProps) {
  const form = useForm<CreateScheduleFormValues>({
    resolver: zodResolver(createScheduleSchema),
    defaultValues: {
      assignment: "",
      startTime: "18:00",
      endTime: "22:00",
      gracePeriod: "10",
      timezone: "",
      days: ["sat", "mon", "tue", "thu"],
    },
  });

  const assignmentId = useId();
  const startId = useId();
  const endId = useId();
  const graceId = useId();
  const timezoneId = useId();

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  function onSubmit(values: CreateScheduleFormValues) {
    // Frontend demonstration only. No API request is performed.
    console.info("Schedule draft validated (demo only).", values);

    onSubmitted();
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle>New schedule</DialogTitle>

          <DialogDescription className="mt-1.5">
            Repeats every week until you change it.
          </DialogDescription>

          <div className="mt-6">
            <Controller
              control={form.control}
              name="assignment"
              render={({ field, fieldState }) => {
                const selected = SCHEDULE_ASSIGNMENT_OPTIONS.find(
                  (option) => option.value === field.value,
                );

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={assignmentId} className="sr-only">
                      Members or team
                    </FieldLabel>

                    <Select
                      name={field.name}
                      value={field.value === "" ? null : field.value}
                      onValueChange={(value) =>
                        field.onChange(typeof value === "string" ? value : "")
                      }
                    >
                      <SelectTrigger
                        id={assignmentId}
                        ref={field.ref}
                        onBlur={field.onBlur}
                        aria-invalid={fieldState.invalid}
                        className={cn(
                          "h-11 w-full rounded-lg border-input",
                          !selected && "text-muted-foreground",
                        )}
                      >
                        <span>{selected?.label ?? "Members or team"}</span>
                      </SelectTrigger>

                      <SelectContent>
                        {SCHEDULE_ASSIGNMENT_OPTIONS.map((option) => (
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
          </div>

          <div className="mt-5 grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <Controller
              control={form.control}
              name="startTime"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={startId}>Start</FieldLabel>

                  <Input
                    id={startId}
                    type="time"
                    step={300}
                    {...field}
                    aria-invalid={fieldState.invalid}
                    className="h-11 rounded-lg"
                  />

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="endTime"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={endId}>End</FieldLabel>

                  <Input
                    id={endId}
                    type="time"
                    step={300}
                    {...field}
                    aria-invalid={fieldState.invalid}
                    className="h-11 rounded-lg"
                  />

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              )}
            />
          </div>

          <div className="mt-5 grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <Controller
              control={form.control}
              name="gracePeriod"
              render={({ field, fieldState }) => {
                const numericValue = Number(field.value);
                const safeValue = Number.isFinite(numericValue)
                  ? numericValue
                  : GRACE_MIN;

                function updateGrace(nextValue: number) {
                  const clamped = Math.min(
                    GRACE_MAX,
                    Math.max(GRACE_MIN, nextValue),
                  );

                  field.onChange(String(clamped));
                }

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={graceId}>
                      Grace period (min)
                    </FieldLabel>

                    <div className="flex h-11 items-center justify-between rounded-lg border border-input bg-background px-1.5">
                      <button
                        type="button"
                        aria-label="Decrease grace period"
                        onClick={() => updateGrace(safeValue - GRACE_STEP)}
                        disabled={safeValue <= GRACE_MIN}
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
                      >
                        <Minus aria-hidden="true" className="size-4" />
                      </button>

                      <Input
                        id={graceId}
                        type="number"
                        inputMode="numeric"
                        min={GRACE_MIN}
                        max={GRACE_MAX}
                        step={1}
                        {...field}
                        aria-invalid={fieldState.invalid}
                        className="h-9 w-16 rounded-md border-0 bg-transparent px-0 text-center text-base focus-visible:border-0 focus-visible:shadow-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />

                      <button
                        type="button"
                        aria-label="Increase grace period"
                        onClick={() => updateGrace(safeValue + GRACE_STEP)}
                        disabled={safeValue >= GRACE_MAX}
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
                      >
                        <Plus aria-hidden="true" className="size-4" />
                      </button>
                    </div>

                    <FieldError>{fieldState.error?.message}</FieldError>
                  </Field>
                );
              }}
            />

            <Controller
              control={form.control}
              name="timezone"
              render={({ field, fieldState }) => {
                const selected = SCHEDULE_TIMEZONE_OPTIONS.find(
                  (option) => option.value === field.value,
                );

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={timezoneId}>Timezone</FieldLabel>

                    <Select
                      name={field.name}
                      value={field.value === "" ? null : field.value}
                      onValueChange={(value) =>
                        field.onChange(typeof value === "string" ? value : "")
                      }
                    >
                      <SelectTrigger
                        id={timezoneId}
                        ref={field.ref}
                        onBlur={field.onBlur}
                        aria-invalid={fieldState.invalid}
                        className={cn(
                          "h-11 w-full rounded-lg border-input",
                          !selected && "text-muted-foreground",
                        )}
                      >
                        <span>{selected?.label ?? "Select timezone"}</span>
                      </SelectTrigger>

                      <SelectContent>
                        {SCHEDULE_TIMEZONE_OPTIONS.map((option) => (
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
          </div>

          <Controller
            control={form.control}
            name="days"
            render={({ field, fieldState }) => {
              const selectedDays: string[] = Array.isArray(field.value)
                ? field.value
                : [];

              function toggleDay(day: string) {
                const nextDays = selectedDays.includes(day)
                  ? selectedDays.filter((value) => value !== day)
                  : [...selectedDays, day];

                field.onChange(nextDays);
              }

              return (
                <fieldset className="mt-5" aria-invalid={fieldState.invalid}>
                  <legend className="sr-only">Repeating days</legend>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    {SCHEDULE_DAY_KEYS.map((day) => (
                      <label
                        key={day}
                        className="body-sm-regular inline-flex items-center gap-2 text-foreground"
                      >
                        <input
                          type="checkbox"
                          className="form-checkbox accent-blue-600"
                          checked={selectedDays.includes(day)}
                          onChange={() => toggleDay(day)}
                        />

                        {SCHEDULE_DAY_LABELS[day]}
                      </label>
                    ))}
                  </div>

                  <FieldError className="mt-2">
                    {fieldState.error?.message}
                  </FieldError>
                </fieldset>
              );
            }}
          />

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
              Create Schedule
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
