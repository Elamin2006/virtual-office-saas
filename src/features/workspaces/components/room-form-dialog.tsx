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
import { Switch } from "@/components/ui/switch";
import type {
  CreateRoomPayload,
  WorkspaceRoom,
} from "@/features/workspaces/api/workspaces-api";
import {
  createDefaultRoomFormValues,
  roomFormSchema,
  roomFormValuesToPayload,
  roomToFormValues,
  type RoomFormValues,
} from "@/features/workspaces/schemas/room.schema";
import {
  getRoomActionErrorMessage,
  ROOM_PRIVACY_OPTIONS,
} from "@/features/workspaces/lib/workspace-display";
import { getFirstFieldError, isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const DIRECT_FIELD_ERRORS: ReadonlyArray<{
  apiField: string;
  formField: FieldPath<RoomFormValues>;
}> = [
  { apiField: "name", formField: "name" },
  { apiField: "privacy", formField: "privacy" },
  { apiField: "bounds.x", formField: "bounds.x" },
  { apiField: "bounds.y", formField: "bounds.y" },
  { apiField: "bounds.w", formField: "bounds.w" },
  { apiField: "bounds.h", formField: "bounds.h" },
  { apiField: "guests_allowed", formField: "guestsAllowed" },
  { apiField: "microphone_allowed", formField: "microphoneAllowed" },
  { apiField: "camera_allowed", formField: "cameraAllowed" },
  { apiField: "screen_share_allowed", formField: "screenShareAllowed" },
  { apiField: "recording_allowed", formField: "recordingAllowed" },
];

const ROOM_FEATURE_FIELDS: ReadonlyArray<{
  name:
    | "guestsAllowed"
    | "microphoneAllowed"
    | "cameraAllowed"
    | "screenShareAllowed"
    | "recordingAllowed";
  label: string;
  description: string;
}> = [
  {
    name: "guestsAllowed",
    label: "Guests allowed",
    description: "Allow authorized guests to enter this room.",
  },
  {
    name: "microphoneAllowed",
    label: "Microphone",
    description: "Allow microphones inside the room.",
  },
  {
    name: "cameraAllowed",
    label: "Camera",
    description: "Allow cameras inside the room.",
  },
  {
    name: "screenShareAllowed",
    label: "Screen share",
    description: "Allow screen sharing inside the room.",
  },
  {
    name: "recordingAllowed",
    label: "Recording allowed",
    description: "Allow recording when the host has permission.",
  },
];

interface RoomFormDialogProps {
  mode: "create" | "edit";
  initialRoom?: WorkspaceRoom | null;
  workspaceName: string;
  memberOptions: ReadonlyArray<{ id: string; name: string }>;
  isLoadingMembers: boolean;
  membersError: string | null;
  onClose: () => void;
  onSubmit: (payload: CreateRoomPayload) => Promise<void>;
}

export function RoomFormDialog({
  mode,
  initialRoom,
  workspaceName,
  memberOptions,
  isLoadingMembers,
  membersError,
  onClose,
  onSubmit,
}: RoomFormDialogProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const nameId = useId();
  const privacyId = useId();
  const boundsBaseId = useId();

  const form = useForm<RoomFormValues>({
    resolver: zodResolver(roomFormSchema),
    defaultValues:
      mode === "edit" && initialRoom
        ? roomToFormValues(initialRoom)
        : createDefaultRoomFormValues(),
  });

  const errors = form.formState.errors;
  const isSubmitting = form.formState.isSubmitting;
  const privacyValue = useWatch({ control: form.control, name: "privacy" });

  function handleOpenChange(open: boolean) {
    if (!open && !isSubmitting) {
      onClose();
    }
  }

  function applyServerErrors(error: unknown) {
    if (!isApiError(error)) {
      setFormError(
        "We couldn't save the room. Check your connection and try again.",
      );
      return;
    }

    let hasFieldError = false;

    for (const { apiField, formField } of DIRECT_FIELD_ERRORS) {
      const message = getFirstFieldError(error, apiField);

      if (!message) {
        continue;
      }

      hasFieldError = true;
      form.setError(formField, { type: "server", message });
    }

    const memberIdsMessage =
      getFirstFieldError(error, "member_ids") ??
      getFirstFieldError(error, "member_ids.0");

    if (memberIdsMessage) {
      hasFieldError = true;
      form.setError("memberIds", { type: "server", message: memberIdsMessage });
    }

    if (!hasFieldError) {
      setFormError(
        getRoomActionErrorMessage(
          error,
          "We couldn't save the room. Please try again.",
        ),
      );
    }
  }

  async function handleSubmit(values: RoomFormValues) {
    if (isSubmitting) {
      return;
    }

    setFormError(null);
    form.clearErrors();

    try {
      await onSubmit(roomFormValuesToPayload(values));
    } catch (error) {
      applyServerErrors(error);
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <form noValidate onSubmit={form.handleSubmit(handleSubmit)}>
          <DialogTitle className="text-heading-24">
            {mode === "edit" ? "Edit room" : "New room"}
          </DialogTitle>

          <DialogDescription className="mt-1.5">
            {mode === "edit"
              ? `Update this room in ${workspaceName}.`
              : `Add a room to ${workspaceName}. Room access is enforced by the server.`}
          </DialogDescription>

          {formError ? (
            <p
              role="alert"
              className="body-sm-medium mt-4 rounded-lg bg-destructive/10 px-3.5 py-3 text-destructive"
            >
              {formError}
            </p>
          ) : null}

          <Field data-invalid={Boolean(errors.name)} className="mt-6">
            <FieldLabel htmlFor={nameId}>Room name</FieldLabel>

            <Input
              id={nameId}
              autoComplete="off"
              placeholder="e.g. Studio B"
              maxLength={120}
              aria-invalid={Boolean(errors.name)}
              className="h-11!"
              {...form.register("name")}
            />

            <FieldError>{errors.name?.message}</FieldError>
          </Field>

          <Controller
            control={form.control}
            name="privacy"
            render={({ field, fieldState }) => {
              const selected = ROOM_PRIVACY_OPTIONS.find(
                (option) => option.value === field.value,
              );

              return (
                <Field
                  data-invalid={fieldState.invalid}
                  className="mt-4"
                >
                  <FieldLabel htmlFor={privacyId}>Privacy</FieldLabel>

                  <Select
                    name={field.name}
                    value={field.value === "" ? null : field.value}
                    onValueChange={(value) =>
                      field.onChange(typeof value === "string" ? value : "")
                    }
                  >
                    <SelectTrigger
                      id={privacyId}
                      ref={field.ref}
                      onBlur={field.onBlur}
                      aria-invalid={fieldState.invalid}
                      className={cn(
                        "h-11! w-full rounded-lg border-input",
                        !selected && "text-muted-foreground",
                      )}
                    >
                      <span>
                        {selected ? selected.label : "Choose privacy"}
                      </span>
                    </SelectTrigger>

                    <SelectContent>
                      {ROOM_PRIVACY_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <p className="body-xs-regular text-muted-foreground">
                    Private rooms are visible to listed members and
                    organization admins.
                  </p>

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              );
            }}
          />

          <fieldset className="mt-4 rounded-xl border border-border bg-muted/30 p-4">
            <legend className="body-sm-medium px-1 font-semibold text-foreground">
              Bounds
            </legend>

            <p className="body-xs-regular text-muted-foreground">
              Room area on the workspace map, in tiles.
            </p>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(["x", "y", "w", "h"] as const).map((key) => {
                const inputId = `${boundsBaseId}-${key}`;
                const label = key === "w" ? "Width" : key === "h" ? "Height" : key.toUpperCase();

                return (
                  <Field
                    key={key}
                    data-invalid={Boolean(errors.bounds?.[key])}
                  >
                    <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
                    <Input
                      id={inputId}
                      type="number"
                      inputMode="numeric"
                      min={key === "w" || key === "h" ? 1 : 0}
                      step={1}
                      aria-invalid={Boolean(errors.bounds?.[key])}
                      className="h-11!"
                      {...form.register(`bounds.${key}`)}
                    />
                    <FieldError>
                      {errors.bounds?.[key]?.message}
                    </FieldError>
                  </Field>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-4">
            <legend className="body-sm-medium font-semibold text-foreground">
              Room permissions
            </legend>

            <div className="mt-2 divide-y divide-border rounded-xl border border-border bg-card">
              {ROOM_FEATURE_FIELDS.map((feature) => {
                const switchId = `${nameId}-${feature.name}`;

                return (
                  <Controller
                    key={feature.name}
                    control={form.control}
                    name={feature.name}
                    render={({ field }) => (
                      <div className="flex items-center justify-between gap-4 px-4 py-3">
                        <div className="min-w-0">
                          <label
                            htmlFor={switchId}
                            className="body-sm-medium block cursor-pointer text-foreground"
                          >
                            {feature.label}
                          </label>
                          <p className="body-xs-regular text-muted-foreground">
                            {feature.description}
                          </p>
                        </div>

                        <Switch
                          id={switchId}
                          name={field.name}
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          onBlur={field.onBlur}
                          aria-label={feature.label}
                        />
                      </div>
                    )}
                  />
                );
              })}
            </div>
          </fieldset>

          {privacyValue === "private" ? (
            <fieldset className="mt-4 rounded-xl border border-border bg-muted/30 p-4">
              <legend className="body-sm-medium px-1 font-semibold text-foreground">
                Members with access
              </legend>

              <p className="body-xs-regular text-muted-foreground">
                Only listed members and organization admins can enter this
                private room.
              </p>

              <FieldError>{errors.memberIds?.message}</FieldError>

              <Controller
                control={form.control}
                name="memberIds"
                render={({ field }) => (
                  <div className="mt-3 max-h-48 space-y-2 overflow-y-auto pr-1">
                    {isLoadingMembers ? (
                      <p className="body-xs-regular text-muted-foreground">
                        Loading organization members…
                      </p>
                    ) : membersError ? (
                      <p className="body-xs-regular text-destructive">
                        {membersError}
                      </p>
                    ) : memberOptions.length === 0 ? (
                      <p className="body-xs-regular text-muted-foreground">
                        No organization members are available to add.
                      </p>
                    ) : (
                      memberOptions.map((member) => {
                        const selected = field.value.includes(member.id);
                        const checkboxId = `${nameId}-member-${member.id}`;

                        return (
                          <label
                            key={member.id}
                            htmlFor={checkboxId}
                            className="body-sm-regular flex cursor-pointer items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2 text-foreground"
                          >
                            <input
                              id={checkboxId}
                              type="checkbox"
                              checked={selected}
                              onChange={(event) => {
                                const next = event.target.checked
                                  ? Array.from(
                                      new Set([...field.value, member.id]),
                                    )
                                  : field.value.filter(
                                      (id) => id !== member.id,
                                    );

                                field.onChange(next);
                              }}
                              className="size-4 shrink-0 accent-[var(--action-primary-default)]"
                            />
                            <span className="min-w-0 truncate">
                              {member.name}
                            </span>
                          </label>
                        );
                      })
                    )}
                  </div>
                )}
              />
            </fieldset>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="48"
              disabled={isSubmitting}
              onClick={() => handleOpenChange(false)}
              className="h-10! w-auto! rounded-lg border border-slate-300 px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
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
                  Saving…
                </>
              ) : mode === "edit" ? (
                "Save room"
              ) : (
                "Create room"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
