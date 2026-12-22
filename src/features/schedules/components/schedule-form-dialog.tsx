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
import { useTeams } from "@/features/dashboard/hooks/use-dashboard-queries";
import { getMemberName } from "@/features/members/lib/member-display";
import type {
  CreateSchedulePayload,
  ScheduleRecord,
  UpdateSchedulePayload,
} from "@/features/schedules/api/schedules-api";
import { useScheduleMemberOptions } from "@/features/schedules/hooks/use-schedules";
import {
  SCHEDULE_KIND_LABELS,
  SCHEDULE_TIMEZONE_SUGGESTIONS,
  SCHEDULE_WEEKDAYS,
  formatScheduleTimeZoneLabel,
  getScheduleTarget,
} from "@/features/schedules/lib/schedule-display";
import {
  createDefaultScheduleFormValues,
  scheduleFormSchema,
  scheduleFormValuesToCreatePayload,
  scheduleFormValuesToUpdatePayload,
  scheduleToFormValues,
  type ScheduleFormValues,
} from "@/features/schedules/schemas/schedule.schema";
import { useAllWorkspaces } from "@/features/workspaces/hooks/use-workspaces";
import {
  getRoomName,
  getWorkspaceName,
  getWorkspaceRooms,
} from "@/features/workspaces/lib/workspace-display";
import { getFirstFieldError, isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const NO_ROOM_VALUE = "__no_room__";

const API_FIELD_TO_FORM_FIELD: Readonly<
  Record<string, FieldPath<ScheduleFormValues>>
> = {
  name: "name",
  kind: "kind",
  membership_id: "membershipId",
  team_id: "teamId",
  days: "days",
  starts_on: "startsOn",
  ends_on: "endsOn",
  start_time: "startTime",
  end_time: "endTime",
  timezone: "timezone",
  grace_minutes: "graceMinutes",
  min_attendance_minutes: "minAttendanceMinutes",
  break_minutes: "breakMinutes",
  room_id: "roomId",
  reason: "reason",
};

interface ScheduleFormDialogProps {
  organizationId: string;
  organizationTimeZone: string | null;
  todayDate: string;
  mode: "create" | "edit";
  initialSchedule?: ScheduleRecord | null;
  onClose: () => void;
  onCreate: (payload: CreateSchedulePayload) => Promise<void>;
  onUpdate: (payload: UpdateSchedulePayload) => Promise<void>;
}

export function ScheduleFormDialog({
  organizationId,
  organizationTimeZone,
  todayDate,
  mode,
  initialSchedule,
  onClose,
  onCreate,
  onUpdate,
}: ScheduleFormDialogProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const titleId = useId();
  const nameId = useId();
  const membershipId = useId();
  const teamId = useId();
  const startsOnId = useId();
  const endsOnId = useId();
  const startTimeId = useId();
  const endTimeId = useId();
  const timezoneId = useId();
  const timezoneListId = useId();
  const graceId = useId();
  const minAttendanceId = useId();
  const breakId = useId();
  const roomId = useId();
  const reasonId = useId();

  const isEdit = mode === "edit" && Boolean(initialSchedule);
  const schedule = isEdit ? initialSchedule ?? null : null;

  const form = useForm<ScheduleFormValues>({
    resolver: zodResolver(scheduleFormSchema),
    defaultValues:
      schedule !== null
        ? scheduleToFormValues(schedule)
        : createDefaultScheduleFormValues(todayDate, organizationTimeZone),
  });

  const kind = useWatch({ control: form.control, name: "kind" });
  const targetType = useWatch({ control: form.control, name: "targetType" });
  const watchedMembershipId = useWatch({
    control: form.control,
    name: "membershipId",
  });
  const selectedRoomId = useWatch({ control: form.control, name: "roomId" });
  const errors = form.formState.errors;
  const isSubmitting = form.formState.isSubmitting;

  const memberOptionsQuery = useScheduleMemberOptions(
    organizationId,
    !isEdit,
  );
  const teamsQuery = useTeams(organizationId);
  const workspacesQuery = useAllWorkspaces(organizationId);

  const members = memberOptionsQuery.data ?? [];
  const teams = teamsQuery.data?.items ?? [];
  const roomOptions = (workspacesQuery.data ?? []).flatMap((workspace) =>
    getWorkspaceRooms(workspace).map((room) => ({
      id: room.id,
      label: `${getWorkspaceName(workspace)} / ${getRoomName(room)}`,
    })),
  );

  if (
    schedule?.room &&
    !roomOptions.some((option) => option.id === schedule.room?.id)
  ) {
    roomOptions.unshift({
      id: schedule.room.id,
      label: getRoomName(schedule.room),
    });
  }

  const selectedRoom =
    roomOptions.find((option) => option.id === selectedRoomId) ?? null;
  const selectedMember =
    members.find((member) => member.id === watchedMembershipId) ?? null;

  const timezoneOptions = (() => {
    const values = new Set<string>();
    const organizationZone = organizationTimeZone?.trim();

    if (organizationZone) {
      values.add(organizationZone);
    }

    for (const zone of SCHEDULE_TIMEZONE_SUGGESTIONS) {
      values.add(zone);
    }

    try {
      const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

      if (browserZone) {
        values.add(browserZone);
      }
    } catch {
      // Ignore environments without timezone detection.
    }

    return Array.from(values);
  })();

  function handleOpenChange(open: boolean) {
    if (!open && !isSubmitting) {
      onClose();
    }
  }

  function applyServerErrors(error: unknown) {
    if (!isApiError(error)) {
      setFormError(
        "We couldn't save the schedule. Check your connection and try again.",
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
      if (!hasFieldError) {
        setFormError(
          getFirstFieldError(error, "message") ??
            (error.message.trim().length > 0
              ? error.message
              : "We couldn't save the schedule. Please try again."),
        );
      } else {
        setFormError(
          "Some schedule fields could not be saved. Review the highlighted fields and try again.",
        );
      }
    }
  }

  async function handleSubmit(values: ScheduleFormValues) {
    if (isSubmitting) {
      return;
    }

    setFormError(null);
    form.clearErrors();

    try {
      if (isEdit && schedule) {
        await onUpdate(scheduleFormValuesToUpdatePayload(schedule, values));
      } else {
        await onCreate(scheduleFormValuesToCreatePayload(values));
      }
    } catch (error) {
      applyServerErrors(error);
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <form noValidate onSubmit={form.handleSubmit(handleSubmit)}>
          <DialogTitle id={titleId} className="text-heading-24">
            {isEdit ? "Edit schedule" : "New schedule"}
          </DialogTitle>

          <DialogDescription className="mt-1.5">
            {isEdit
              ? "Saving changes regenerates future sessions. Existing past sessions keep their original policy."
              : "Sessions are generated automatically from the schedule timing, timezone, and policy."}
          </DialogDescription>

          {formError ? (
            <p
              role="alert"
              className="body-sm-medium mt-4 rounded-lg bg-destructive/10 px-3.5 py-3 text-destructive"
            >
              {formError}
            </p>
          ) : null}

          {isEdit && schedule ? (
            <section
              aria-labelledby={`${titleId}-assignment`}
              className="mt-6 rounded-xl border border-border bg-muted/30 p-4"
            >
              <h3
                id={`${titleId}-assignment`}
                className="body-sm-medium font-semibold text-foreground"
              >
                Assignment
              </h3>

              <p className="body-sm-regular mt-1 text-muted-foreground">
                {getScheduleTarget(schedule).kind === "team"
                  ? `Team · ${getScheduleTarget(schedule).label}`
                  : `Member · ${getScheduleTarget(schedule).label}`}{" "}
                · {SCHEDULE_KIND_LABELS[schedule.kind]}
              </p>

              <p className="body-xs-regular mt-1 text-muted-foreground">
                The assignment and schedule kind cannot be changed after the
                schedule is created.
              </p>
            </section>
          ) : (
            <section
              aria-labelledby={`${titleId}-assignment`}
              className="mt-6 rounded-xl border border-border bg-muted/30 p-4"
            >
              <h3
                id={`${titleId}-assignment`}
                className="body-sm-medium font-semibold text-foreground"
              >
                Assignment
              </h3>

              <Controller
                control={form.control}
                name="targetType"
                render={({ field }) => (
                  <div className="mt-3">
                    <p className="body-xs-regular text-muted-foreground">
                      Schedule for
                    </p>

                    <div
                      role="group"
                      aria-label="Schedule target type"
                      className="mt-1.5 inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1"
                    >
                      {(
                        [
                          { value: "member", label: "Member" },
                          { value: "team", label: "Team" },
                        ] as const
                      ).map((option) => {
                        const isActive = field.value === option.value;

                        return (
                          <button
                            key={option.value}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => field.onChange(option.value)}
                            className={cn(
                              "body-sm-medium rounded-lg px-4 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]",
                              isActive
                                ? "bg-[var(--form-focus-shadow)] text-[var(--action-primary-default)]"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground",
                            )}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              />

              {targetType === "member" ? (
                <Controller
                  control={form.control}
                  name="membershipId"
                  render={({ field, fieldState }) => (
                    <Field
                      data-invalid={fieldState.invalid}
                      className="mt-4"
                    >
                      <FieldLabel htmlFor={membershipId}>Member</FieldLabel>

                      <Select
                        name={field.name}
                        value={field.value === "" ? null : field.value}
                        disabled={memberOptionsQuery.isPending}
                        onValueChange={(value) =>
                          field.onChange(
                            typeof value === "string" ? value : "",
                          )
                        }
                      >
                        <SelectTrigger
                          id={membershipId}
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
                              : (selectedMember
                                  ? getMemberName(selectedMember)
                                  : "Select a member")}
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
                          Members could not be loaded. Refresh the page and try
                          again.
                        </p>
                      ) : null}

                      <FieldError>{fieldState.error?.message}</FieldError>
                    </Field>
                  )}
                />
              ) : (
                <Controller
                  control={form.control}
                  name="teamId"
                  render={({ field, fieldState }) => {
                    const selectedTeam =
                      teams.find((team) => team.id === field.value) ?? null;

                    return (
                      <Field data-invalid={fieldState.invalid} className="mt-4">
                        <FieldLabel htmlFor={teamId}>Team</FieldLabel>

                        <Select
                          name={field.name}
                          value={field.value === "" ? null : field.value}
                          disabled={teamsQuery.isPending}
                          onValueChange={(value) =>
                            field.onChange(
                              typeof value === "string" ? value : "",
                            )
                          }
                        >
                          <SelectTrigger
                            id={teamId}
                            ref={field.ref}
                            onBlur={field.onBlur}
                            aria-invalid={fieldState.invalid}
                            aria-busy={teamsQuery.isPending}
                            className={cn(
                              "h-11! w-full rounded-lg border-input",
                              !selectedTeam && "text-muted-foreground",
                            )}
                          >
                            <span>
                              {teamsQuery.isPending
                                ? "Loading teams…"
                                : (selectedTeam?.name ?? "Select a team")}
                            </span>
                          </SelectTrigger>

                          <SelectContent>
                            {teams.map((team) => (
                              <SelectItem key={team.id} value={team.id}>
                                {team.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        {teamsQuery.isError ? (
                          <p
                            role="status"
                            className="body-xs-regular mt-1.5 text-muted-foreground"
                          >
                            Teams could not be loaded. Refresh the page and try
                            again.
                          </p>
                        ) : null}

                        <FieldError>{fieldState.error?.message}</FieldError>
                      </Field>
                    );
                  }}
                />
              )}
            </section>
          )}

          <section
            aria-labelledby={`${titleId}-timing`}
            className="mt-5 rounded-xl border border-border bg-muted/30 p-4"
          >
            <h3
              id={`${titleId}-timing`}
              className="body-sm-medium font-semibold text-foreground"
            >
              Timing
            </h3>

            <Field className="mt-3" data-invalid={Boolean(errors.name)}>
              <FieldLabel htmlFor={nameId}>Schedule name</FieldLabel>

              <Input
                id={nameId}
                autoComplete="off"
                placeholder="e.g. Frontend cohort"
                maxLength={120}
                aria-invalid={Boolean(errors.name)}
                className="h-11!"
                {...form.register("name")}
              />

              <FieldError>{errors.name?.message}</FieldError>
            </Field>

            {!isEdit ? (
              <Controller
                control={form.control}
                name="kind"
                render={({ field, fieldState }) => (
                  <Field
                    className="mt-4"
                    data-invalid={fieldState.invalid}
                  >
                    <FieldLabel className="mb-1.5">Schedule type</FieldLabel>

                    <div
                      role="group"
                      aria-label="Schedule type"
                      className="inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1"
                    >
                      {(
                        [
                          { value: "weekly", label: "Weekly" },
                          { value: "one_off", label: "One-off" },
                        ] as const
                      ).map((option) => {
                        const isActive = field.value === option.value;

                        return (
                          <button
                            key={option.value}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => field.onChange(option.value)}
                            className={cn(
                              "body-sm-medium rounded-lg px-4 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]",
                              isActive
                                ? "bg-[var(--form-focus-shadow)] text-[var(--action-primary-default)]"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground",
                            )}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>

                    <p className="body-xs-regular mt-1.5 text-muted-foreground">
                      {kind === "weekly"
                        ? "Repeats on the selected weekdays until the end date."
                        : "Runs once on the start date."}
                    </p>

                    <FieldError>{fieldState.error?.message}</FieldError>
                  </Field>
                )}
              />
            ) : null}

            {kind === "weekly" ? (
              <Controller
                control={form.control}
                name="days"
                render={({ field, fieldState }) => {
                  const selectedDays: number[] = Array.isArray(field.value)
                    ? field.value
                    : [];

                  function toggleDay(day: number) {
                    const nextDays = selectedDays.includes(day)
                      ? selectedDays.filter((value) => value !== day)
                      : [...selectedDays, day];

                    field.onChange(nextDays);
                  }

                  return (
                    <fieldset
                      className="mt-4"
                      aria-invalid={fieldState.invalid}
                    >
                      <legend className="body-sm-medium text-foreground">
                        Weekdays
                      </legend>

                      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                        {SCHEDULE_WEEKDAYS.map((day) => (
                          <label
                            key={day.value}
                            className="body-sm-regular inline-flex items-center gap-2 text-foreground"
                          >
                            <input
                              type="checkbox"
                              className="form-checkbox accent-blue-600"
                              checked={selectedDays.includes(day.value)}
                              onChange={() => toggleDay(day.value)}
                            />

                            {day.shortLabel}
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
                    <FieldLabel htmlFor={endsOnId}>
                      End date (optional)
                    </FieldLabel>

                    <Input
                      id={endsOnId}
                      type="date"
                      {...field}
                      aria-invalid={fieldState.invalid}
                      className="h-11! rounded-lg"
                    />

                    <p className="body-xs-regular mt-1 text-muted-foreground">
                      Leave blank for no end date.
                    </p>

                    <FieldError>{fieldState.error?.message}</FieldError>
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="startTime"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={startTimeId}>Start time</FieldLabel>

                    <Input
                      id={startTimeId}
                      type="time"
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
                name="endTime"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={endTimeId}>End time</FieldLabel>

                    <Input
                      id={endTimeId}
                      type="time"
                      {...field}
                      aria-invalid={fieldState.invalid}
                      className="h-11! rounded-lg"
                    />

                    <FieldError>{fieldState.error?.message}</FieldError>
                  </Field>
                )}
              />
            </div>

            <Field className="mt-4" data-invalid={Boolean(errors.timezone)}>
              <FieldLabel htmlFor={timezoneId}>Timezone (optional)</FieldLabel>

              <Input
                id={timezoneId}
                list={timezoneListId}
                autoComplete="off"
                placeholder="e.g. Africa/Cairo"
                aria-invalid={Boolean(errors.timezone)}
                className="h-11!"
                {...form.register("timezone")}
              />

              <datalist id={timezoneListId}>
                {timezoneOptions.map((zone) => (
                  <option key={zone} value={zone} />
                ))}
              </datalist>

              <p className="body-xs-regular mt-1 text-muted-foreground">
                Leave blank to use the organization timezone (
                {formatScheduleTimeZoneLabel(null, organizationTimeZone)}). Enter
                an IANA timezone name to override it.
              </p>

              <FieldError>{errors.timezone?.message}</FieldError>
            </Field>
          </section>

          <section
            aria-labelledby={`${titleId}-policy`}
            className="mt-5 rounded-xl border border-border bg-muted/30 p-4"
          >
            <h3
              id={`${titleId}-policy`}
              className="body-sm-medium font-semibold text-foreground"
            >
              Attendance policy
            </h3>

            <p className="body-xs-regular mt-1 text-muted-foreground">
              Policy values are stored with each session. Attendance outcomes are
              calculated separately from scheduled sessions.
            </p>

            <div className="mt-3 grid gap-x-5 gap-y-4 sm:grid-cols-3">
              <Field
                data-invalid={Boolean(errors.graceMinutes)}
              >
                <FieldLabel htmlFor={graceId}>
                  Grace period (min)
                </FieldLabel>

                <Input
                  id={graceId}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={240}
                  step={1}
                  aria-invalid={Boolean(errors.graceMinutes)}
                  className="h-11!"
                  {...form.register("graceMinutes")}
                />

                <FieldError>{errors.graceMinutes?.message}</FieldError>
              </Field>

              <Field
                data-invalid={Boolean(errors.minAttendanceMinutes)}
              >
                <FieldLabel htmlFor={minAttendanceId}>
                  Minimum attendance (min)
                </FieldLabel>

                <Input
                  id={minAttendanceId}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={1440}
                  step={1}
                  placeholder="Optional"
                  aria-invalid={Boolean(errors.minAttendanceMinutes)}
                  className="h-11!"
                  {...form.register("minAttendanceMinutes")}
                />

                <FieldError>
                  {errors.minAttendanceMinutes?.message}
                </FieldError>
              </Field>

              <Field data-invalid={Boolean(errors.breakMinutes)}>
                <FieldLabel htmlFor={breakId}>Break time (min)</FieldLabel>

                <Input
                  id={breakId}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={480}
                  step={1}
                  aria-invalid={Boolean(errors.breakMinutes)}
                  className="h-11!"
                  {...form.register("breakMinutes")}
                />

                <FieldError>{errors.breakMinutes?.message}</FieldError>
              </Field>
            </div>
          </section>

          <section
            aria-labelledby={`${titleId}-room`}
            className="mt-5 rounded-xl border border-border bg-muted/30 p-4"
          >
            <h3
              id={`${titleId}-room`}
              className="body-sm-medium font-semibold text-foreground"
            >
              Room
            </h3>

            <Controller
              control={form.control}
              name="roomId"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="mt-3">
                  <FieldLabel htmlFor={roomId}>Assigned room (optional)</FieldLabel>

                  <Select
                    name={field.name}
                    value={
                      field.value.length > 0 ? field.value : NO_ROOM_VALUE
                    }
                    disabled={workspacesQuery.isPending}
                    onValueChange={(value) => {
                      if (typeof value !== "string") {
                        return;
                      }

                      field.onChange(value === NO_ROOM_VALUE ? "" : value);
                    }}
                  >
                    <SelectTrigger
                      id={roomId}
                      ref={field.ref}
                      onBlur={field.onBlur}
                      aria-invalid={fieldState.invalid}
                      aria-busy={workspacesQuery.isPending}
                      className="h-11! w-full rounded-lg border-input"
                    >
                      <span>
                        {workspacesQuery.isPending
                          ? "Loading rooms…"
                          : (selectedRoom?.label ?? "No room")}
                      </span>
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value={NO_ROOM_VALUE}>No room</SelectItem>
                      {roomOptions.map((option) => (
                        <SelectItem key={option.id} value={option.id}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {workspacesQuery.isError ? (
                    <p
                      role="status"
                      className="body-xs-regular mt-1.5 text-muted-foreground"
                    >
                      Rooms could not be loaded. You can still save the schedule
                      without a room.
                    </p>
                  ) : null}

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              )}
            />
          </section>

          {isEdit ? (
            <Field className="mt-5" data-invalid={Boolean(errors.reason)}>
              <FieldLabel htmlFor={reasonId}>
                Change note (optional)
              </FieldLabel>

              <textarea
                id={reasonId}
                rows={3}
                maxLength={500}
                placeholder="Explain why this schedule is being changed."
                aria-invalid={Boolean(errors.reason)}
                className="form-control body-md-regular h-auto! min-h-24 resize-y py-3"
                {...form.register("reason")}
              />

              <FieldError>{errors.reason?.message}</FieldError>
            </Field>
          ) : null}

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
                  {isEdit ? "Saving…" : "Creating…"}
                </>
              ) : isEdit ? (
                "Save changes"
              ) : (
                "Create schedule"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
