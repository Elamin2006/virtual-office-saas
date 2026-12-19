"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Plus, X } from "lucide-react";
import { Controller, useForm, useWatch, type Control } from "react-hook-form";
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
  ACCESS_LINK_TYPES,
  type AccessLink,
  type AccessLinkType,
} from "@/features/access-links/data/access-links-mock";
import {
  accessLinkSchema,
  type AccessLinkFormValues,
} from "@/features/access-links/schemas/access-link.schema";
import { cn } from "@/lib/utils";

interface VirtualAccessLinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (link: AccessLink) => void;
}

const DEFAULT_VALUES: AccessLinkFormValues = {
  type: "Public guest",
  destination: "",
  targetIdentity: "",
  expiry: "7-days",
  customExpiry: "",
  participantLimit: "20",
  requiresApproval: false,
  allowMicrophone: true,
  allowCamera: true,
  allowScreenShare: false,
  allowChat: true,
};

const EXPIRY_OPTIONS = [
  { value: "never", label: "Never expires" },
  { value: "15-minutes", label: "15 minutes" },
  { value: "1-day", label: "1 day" },
  { value: "7-days", label: "7 days" },
  { value: "custom", label: "Choose a date" },
] as const;

const PARTICIPANT_OPTIONS = [
  { value: "1", label: "1 participant" },
  { value: "5", label: "5 participants" },
  { value: "20", label: "20 participants" },
  { value: "50", label: "50 participants" },
  { value: "100", label: "100 participants" },
  { value: "unlimited", label: "Unlimited" },
] as const;

const PREFIXES: Record<AccessLinkType, string> = {
  "Private workspace": "w",
  "Public guest": "g",
  "Member invite": "i",
  Passwordless: "p",
};

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

function createDefaultValues(): AccessLinkFormValues {
  return { ...DEFAULT_VALUES };
}

function createLinkId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `link-${Date.now()}`;
}

function getExpiryDate(values: AccessLinkFormValues): string | null {
  const now = new Date();

  switch (values.expiry) {
    case "never":
      return null;

    case "15-minutes":
      return "15 minutes";

    case "1-day":
      now.setDate(now.getDate() + 1);
      return now.toISOString().slice(0, 10);

    case "7-days":
      now.setDate(now.getDate() + 7);
      return now.toISOString().slice(0, 10);

    case "custom":
      return values.customExpiry || null;

    default:
      return null;
  }
}

function buildAccessLink(values: AccessLinkFormValues): AccessLink {
  const id = createLinkId();
  const slug = id.replaceAll("-", "").slice(0, 8);

  const usageLimit =
    values.participantLimit === "unlimited"
      ? null
      : Number(values.participantLimit);

  return {
    id,
    url: `https://cirvo.app/${PREFIXES[values.type]}/${slug}`,
    type: values.type,
    destination: values.destination.trim(),
    expiresAt: getExpiryDate(values),
    usage: 0,
    usageLimit,
    status: "Active",
    createdAt: new Date().toISOString(),
    requiresApproval:
      values.type === "Public guest" ? values.requiresApproval : false,
    targetIdentity: values.targetIdentity.trim() || undefined,
    permissions: {
      microphone: values.allowMicrophone,
      camera: values.allowCamera,
      screenShare: values.allowScreenShare,
      chat: values.allowChat,
    },
  };
}

export function VirtualAccessLinkDialog({
  open,
  onOpenChange,
  onCreate,
}: VirtualAccessLinkDialogProps) {
  const form = useForm<AccessLinkFormValues>({
    resolver: zodResolver(accessLinkSchema),
    defaultValues: createDefaultValues(),
  });

  const selectedType = useWatch({
    control: form.control,
    name: "type",
  });

  const selectedExpiry = useWatch({
    control: form.control,
    name: "expiry",
  });

  const requiresIdentity =
    selectedType === "Member invite" || selectedType === "Passwordless";

  function handleTypeChange(value: AccessLinkType) {
    form.setValue("type", value, {
      shouldDirty: true,
      shouldValidate: true,
    });

    if (value === "Passwordless") {
      form.setValue("expiry", "15-minutes", {
        shouldDirty: true,
        shouldValidate: true,
      });

      form.setValue("participantLimit", "1", {
        shouldDirty: true,
        shouldValidate: true,
      });

      form.setValue("requiresApproval", false);
    }

    if (value === "Member invite") {
      form.setValue("participantLimit", "1");
      form.setValue("requiresApproval", false);
    }

    if (value === "Private workspace") {
      form.setValue("expiry", "never");
      form.setValue("participantLimit", "unlimited");
      form.setValue("requiresApproval", false);
    }

    if (value === "Public guest") {
      form.setValue("expiry", "7-days");
      form.setValue("participantLimit", "20");
    }
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      form.reset(createDefaultValues());
    }

    onOpenChange(nextOpen);
  }

  function handleSubmit(values: AccessLinkFormValues) {
    const link = buildAccessLink(values);

    onCreate(link);

    form.reset(createDefaultValues());
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <DialogTitle>Create access link</DialogTitle>

            <DialogDescription className="mt-1.5">
              Configure a scoped link for a workspace, guest or member.
            </DialogDescription>
          </div>

          <button
            type="button"
            onClick={() => handleOpenChange(false)}
            aria-label="Close dialog"
            className={cn(
              "rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              FOCUS_RING_CLASSES,
            )}
          >
            <X className="size-4" />
          </button>
        </div>

        <form
          noValidate
          onSubmit={form.handleSubmit(handleSubmit)}
          className="mt-5 space-y-5"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Controller
              control={form.control}
              name="type"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Link type</FieldLabel>

                  <Select
                    value={field.value}
                    onValueChange={(value) =>
                      handleTypeChange(value as AccessLinkType)
                    }
                  >
                    <SelectTrigger
                      ref={field.ref}
                      onBlur={field.onBlur}
                      aria-invalid={fieldState.invalid}
                      className="h-11 w-full rounded-lg"
                    >
                      <span>{field.value}</span>
                    </SelectTrigger>

                    <SelectContent>
                      {ACCESS_LINK_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              )}
            />

            <Field>
              <FieldLabel htmlFor="access-link-destination">
                Destination
              </FieldLabel>

              <Input
                id="access-link-destination"
                placeholder="e.g. Masar HQ or Guest booth"
                className="h-11 rounded-lg"
                {...form.register("destination")}
                aria-invalid={!!form.formState.errors.destination}
              />

              <FieldError>
                {form.formState.errors.destination?.message}
              </FieldError>
            </Field>
          </div>

          {requiresIdentity ? (
            <Field>
              <FieldLabel htmlFor="access-link-identity">
                {selectedType === "Member invite"
                  ? "Invitee phone number"
                  : "Intended user phone number"}
              </FieldLabel>

              <Input
                id="access-link-identity"
                placeholder="Include country code, e.g. +20 10 5555 0101"
                className="h-11 rounded-lg"
                {...form.register("targetIdentity")}
                aria-invalid={!!form.formState.errors.targetIdentity}
              />

              <FieldError>
                {form.formState.errors.targetIdentity?.message}
              </FieldError>
            </Field>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <Controller
              control={form.control}
              name="expiry"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Expires</FieldLabel>

                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      ref={field.ref}
                      onBlur={field.onBlur}
                      aria-invalid={fieldState.invalid}
                      className="h-11 w-full rounded-lg"
                    >
                      <span>
                        {
                          EXPIRY_OPTIONS.find(
                            (option) => option.value === field.value,
                          )?.label
                        }
                      </span>
                    </SelectTrigger>

                    <SelectContent>
                      {EXPIRY_OPTIONS.map((option) => {
                        const disabled =
                          selectedType === "Passwordless" &&
                          !["15-minutes", "1-day"].includes(option.value);

                        return (
                          <SelectItem
                            key={option.value}
                            value={option.value}
                            disabled={disabled}
                          >
                            {option.label}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="participantLimit"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Participant limit</FieldLabel>

                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={selectedType === "Passwordless"}
                  >
                    <SelectTrigger
                      ref={field.ref}
                      onBlur={field.onBlur}
                      aria-invalid={fieldState.invalid}
                      className="h-11 w-full rounded-lg"
                    >
                      <span>
                        {
                          PARTICIPANT_OPTIONS.find(
                            (option) => option.value === field.value,
                          )?.label
                        }
                      </span>
                    </SelectTrigger>

                    <SelectContent>
                      {PARTICIPANT_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              )}
            />
          </div>

          {selectedExpiry === "custom" ? (
            <Field>
              <FieldLabel htmlFor="access-link-custom-expiry">
                Expiry date
              </FieldLabel>

              <div className="relative">
                <Calendar
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground"
                />

                <Input
                  id="access-link-custom-expiry"
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  className="h-11 rounded-lg pl-10"
                  {...form.register("customExpiry")}
                  aria-invalid={!!form.formState.errors.customExpiry}
                />
              </div>

              <FieldError>
                {form.formState.errors.customExpiry?.message}
              </FieldError>
            </Field>
          ) : null}

          <div className="rounded-xl border border-border p-4">
            <p className="text-sm font-semibold text-foreground">
              Access controls
            </p>

            <div className="mt-3 space-y-4">
              {selectedType === "Public guest" ? (
                <AccessToggle
                  control={form.control}
                  name="requiresApproval"
                  label="Host approval required"
                  description="Guests wait for a host to approve entry."
                />
              ) : null}

              <AccessToggle
                control={form.control}
                name="allowMicrophone"
                label="Allow microphone"
              />

              <AccessToggle
                control={form.control}
                name="allowCamera"
                label="Allow camera"
              />

              <AccessToggle
                control={form.control}
                name="allowScreenShare"
                label="Allow screen sharing"
              />

              <AccessToggle
                control={form.control}
                name="allowChat"
                label="Allow chat"
              />
            </div>

            <p className="mt-3 text-xs text-muted-foreground">
              Permissions are saved as demo configuration only. Production
              enforcement must happen on the server.
            </p>
          </div>

          <div className="flex flex-col-reverse justify-end gap-2 border-t border-border pt-4 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              size="48"
              onClick={() => handleOpenChange(false)}
              className="h-10! w-full! rounded-lg sm:w-auto!"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              size="48"
              disabled={form.formState.isSubmitting}
              className="h-10! w-full! rounded-lg sm:w-auto!"
            >
              <Plus className="size-4" />
              Create link
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}


type ToggleFieldName =
  | "requiresApproval"
  | "allowMicrophone"
  | "allowCamera"
  | "allowScreenShare"
  | "allowChat";

interface AccessToggleProps {
  control: Control<AccessLinkFormValues>;
  name: ToggleFieldName;
  label: string;
  description?: string;
}

function AccessToggle({
  control,
  name,
  label,
  description,
}: AccessToggleProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-foreground">{label}</p>

            {description ? (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>

          <Switch
            ref={field.ref}
            name={field.name}
            checked={field.value}
            onCheckedChange={field.onChange}
            onBlur={field.onBlur}
          />
        </div>
      )}
    />
  );
}
