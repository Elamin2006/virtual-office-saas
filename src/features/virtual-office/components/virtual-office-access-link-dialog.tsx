"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Minus, Plus } from "lucide-react";
import { useId } from "react";
import { Controller, useForm, type Control } from "react-hook-form";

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
import {
  VIRTUAL_OFFICE_ACCESS_LINK_TYPE_OPTIONS,
  VIRTUAL_OFFICE_ROOMS,
} from "@/features/virtual-office/data/virtual-office-mock";
import {
  createAccessLinkSchema,
  getDefaultAccessLinkExpiryDate,
  type CreateAccessLinkFormValues,
} from "@/features/virtual-office/schemas/create-access-link.schema";
import { cn } from "@/lib/utils";

interface VirtualOfficeAccessLinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function createDefaultValues(): CreateAccessLinkFormValues {
  return {
    type: "",
    room: "",
    expires: getDefaultAccessLinkExpiryDate(),
    participantCap: 20,
    hostApproval: true,
    microphone: true,
    camera: true,
    screenShare: true,
    chat: true,
  };
}

const ROOM_OPTIONS = VIRTUAL_OFFICE_ROOMS.map((room) => ({
  value: room.id,
  label: room.label,
}));

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

export function VirtualOfficeAccessLinkDialog({
  open,
  onOpenChange,
}: VirtualOfficeAccessLinkDialogProps) {
  const form = useForm<CreateAccessLinkFormValues>({
    resolver: zodResolver(createAccessLinkSchema),
    defaultValues: createDefaultValues(),
  });

  function handleOpenChange(nextOpen: boolean) {
    onOpenChange(nextOpen);

    if (!nextOpen) {
      form.reset(createDefaultValues());
    }
  }

  function onSubmit(values: CreateAccessLinkFormValues) {
    // Frontend demonstration only. No API request is performed.
    console.info("Create access link submitted.", values);

    form.reset(createDefaultValues());
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle>Create access link</DialogTitle>

          <DialogDescription className="mt-1.5">
            Guests never get a student or mentor identity.
          </DialogDescription>

          <div className="mt-6 grid gap-x-5 gap-y-6 sm:grid-cols-2">
            <AccessLinkSelectField
              control={form.control}
              name="type"
              ariaLabel="Access link type"
              placeholder="Type"
              options={VIRTUAL_OFFICE_ACCESS_LINK_TYPE_OPTIONS}
            />

            <AccessLinkSelectField
              control={form.control}
              name="room"
              ariaLabel="Room"
              placeholder="Room"
              options={ROOM_OPTIONS}
            />

            <ExpiresField control={form.control} />

            <ParticipantCapField control={form.control} />
          </div>

          <div className="mt-5">
            <AccessToggleRow
              control={form.control}
              name="hostApproval"
              label="Host approval"
            />

            <AccessToggleRow
              control={form.control}
              name="microphone"
              label="Microphone"
            />

            <AccessToggleRow
              control={form.control}
              name="camera"
              label="Camera"
            />

            <AccessToggleRow
              control={form.control}
              name="screenShare"
              label="Screen share"
            />

            <AccessToggleRow control={form.control} name="chat" label="Chat" />
          </div>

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
              {form.formState.isSubmitting ? "Creating..." : "Create link"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface AccessLinkOption {
  value: string;
  label: string;
}

interface AccessLinkSelectFieldProps {
  control: Control<CreateAccessLinkFormValues>;
  name: "type" | "room";
  ariaLabel: string;
  placeholder: string;
  options: readonly AccessLinkOption[];
}

function AccessLinkSelectField({
  control,
  name,
  ariaLabel,
  placeholder,
  options,
}: AccessLinkSelectFieldProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const selectedOption = options.find(
          (option) => option.value === field.value,
        );

        return (
          <Field data-invalid={fieldState.invalid}>
            <Select
              name={field.name}
              value={field.value || null}
              onValueChange={(value) => {
                field.onChange(value ?? "");
              }}
            >
              <SelectTrigger
                ref={field.ref}
                onBlur={field.onBlur}
                aria-label={ariaLabel}
                aria-invalid={fieldState.invalid}
                className="h-10 w-full rounded-lg border-input"
              >
                <span
                  className={cn(!selectedOption && "text-muted-foreground")}
                >
                  {selectedOption?.label ?? placeholder}
                </span>
              </SelectTrigger>

              <SelectContent>
                {options.map((option) => (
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
  );
}

interface FormControlProps {
  control: Control<CreateAccessLinkFormValues>;
}

function ExpiresField({ control }: FormControlProps) {
  const inputId = useId();

  return (
    <Controller
      control={control}
      name="expires"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={inputId}>Expires</FieldLabel>

          <div className="relative">
            <Calendar
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 z-10 size-4.5 -translate-y-1/2 text-foreground"
            />

            <Input
              {...field}
              id={inputId}
              type="date"
              aria-invalid={fieldState.invalid}
              className="h-10 rounded-lg border-input pr-3 pl-10 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0"
            />
          </div>

          <FieldError>{fieldState.error?.message}</FieldError>
        </Field>
      )}
    />
  );
}

function ParticipantCapField({ control }: FormControlProps) {
  const labelId = useId();

  return (
    <Controller
      control={control}
      name="participantCap"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel id={labelId}>Participant cap</FieldLabel>

          <div
            role="group"
            aria-labelledby={labelId}
            className="flex h-10 items-center justify-center gap-5 rounded-lg border border-input bg-background px-2"
          >
            <button
              type="button"
              aria-label="Decrease participant cap"
              disabled={field.value <= 1}
              onClick={() => field.onChange(Math.max(1, field.value - 1))}
              className={cn(
                "inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40",
                FOCUS_RING_CLASSES,
              )}
            >
              <Minus aria-hidden="true" className="size-4" />
            </button>

            <span className="body-md-medium min-w-8 text-center tabular-nums text-foreground">
              {field.value}
            </span>

            <button
              type="button"
              aria-label="Increase participant cap"
              disabled={field.value >= 100}
              onClick={() => field.onChange(Math.min(100, field.value + 1))}
              className={cn(
                "inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40",
                FOCUS_RING_CLASSES,
              )}
            >
              <Plus aria-hidden="true" className="size-4" />
            </button>
          </div>

          <FieldError>{fieldState.error?.message}</FieldError>
        </Field>
      )}
    />
  );
}

type ToggleFieldName =
  | "hostApproval"
  | "microphone"
  | "camera"
  | "screenShare"
  | "chat";

interface AccessToggleRowProps {
  control: Control<CreateAccessLinkFormValues>;
  name: ToggleFieldName;
  label: string;
}

function AccessToggleRow({ control, name, label }: AccessToggleRowProps) {
  const switchId = useId();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className="flex items-center justify-between gap-4 border-b border-border py-4">
          <label
            htmlFor={switchId}
            className="body-md-medium cursor-pointer text-foreground"
          >
            {label}
          </label>

          <Switch
            id={switchId}
            ref={field.ref}
            name={field.name}
            checked={field.value}
            onCheckedChange={(checked) => field.onChange(checked)}
            onBlur={field.onBlur}
          />
        </div>
      )}
    />
  );
}
