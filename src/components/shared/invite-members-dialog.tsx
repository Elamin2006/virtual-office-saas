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
  parsePhoneLines,
  type InviteMembersFormValues,
  type InviteMembersSchema,
} from "@/schemas/invite-members.schema";
import { cn } from "@/lib/utils";

export interface InviteMembersResult {
  count: number;
  phoneNumbers: string[];
  team: string;
  role: string;
}

interface InviteMembersDialogProps {
  onClose: () => void;
  onSubmitted: (result: InviteMembersResult) => void;
  schema: InviteMembersSchema;
  teams: readonly string[];
  roles: readonly string[];
  defaultTeam?: string;
  defaultRole?: string;
  organizationName?: string;
  title?: string;
  description?: string;
}

const PHONE_PLACEHOLDER = "+20 10 5555 0101\n+20 11 5555 0202";

export function InviteMembersDialog({
  onClose,
  onSubmitted,
  schema,
  teams,
  roles,
  defaultTeam = "",
  defaultRole = "",
  organizationName = "your organization",
  title = "Invite members",
  description,
}: InviteMembersDialogProps) {
  const initialTeam = teams.includes(defaultTeam) ? defaultTeam : "";
  const initialRole = roles.includes(defaultRole) ? defaultRole : "";

  const form = useForm<InviteMembersFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      phoneNumbers: "",
      team: initialTeam,
      role: initialRole,
    },
  });

  const phoneNumbersId = useId();
  const teamId = useId();
  const roleId = useId();
  const phoneNumbersError = form.formState.errors.phoneNumbers?.message;

  function handleOpenChange(open: boolean) {
    if (!open) onClose();
  }

  function onSubmit(values: InviteMembersFormValues) {
    const phoneNumbers = parsePhoneLines(values.phoneNumbers);

    if (
      phoneNumbers.length === 0 ||
      !teams.includes(values.team) ||
      !roles.includes(values.role)
    ) {
      return;
    }

    onSubmitted({
      count: phoneNumbers.length,
      phoneNumbers,
      team: values.team,
      role: values.role,
    });
  }

  const resolvedDescription =
    description ?? `They’ll get an invitation to join ${organizationName}.`;

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle className="text-heading-24">{title}</DialogTitle>
          <DialogDescription className="mt-1.5">
            {resolvedDescription}
          </DialogDescription>

          <Field data-invalid={Boolean(phoneNumbersError)} className="mt-6">
            <FieldLabel htmlFor={phoneNumbersId}>
              Phone numbers, one per line
            </FieldLabel>
            <textarea
              id={phoneNumbersId}
              rows={3}
              autoComplete="off"
              spellCheck={false}
              placeholder={PHONE_PLACEHOLDER}
              aria-invalid={Boolean(phoneNumbersError)}
              aria-describedby={
                phoneNumbersError ? `${phoneNumbersId}-error` : undefined
              }
              className="form-control body-md-regular h-auto! min-h-24 resize-y py-3"
              {...form.register("phoneNumbers")}
            />
            <FieldError id={`${phoneNumbersId}-error`}>
              {phoneNumbersError}
            </FieldError>
          </Field>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Controller
              control={form.control}
              name="team"
              render={({ field, fieldState }) => {
                const selected = teams.find((option) => option === field.value);

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={teamId} className="sr-only">
                      Team
                    </FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value === "" ? null : field.value}
                      onValueChange={(value) =>
                        field.onChange(typeof value === "string" ? value : "")
                      }
                    >
                      <SelectTrigger
                        id={teamId}
                        ref={field.ref}
                        onBlur={field.onBlur}
                        aria-invalid={fieldState.invalid}
                        className={cn(
                          "h-11! w-full rounded-lg border-input",
                          !selected && "text-muted-foreground",
                        )}
                      >
                        <span>{selected ?? "Team"}</span>
                      </SelectTrigger>
                      <SelectContent>
                        {teams.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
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
              name="role"
              render={({ field, fieldState }) => {
                const selected = roles.find((option) => option === field.value);

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={roleId} className="sr-only">
                      Role
                    </FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value === "" ? null : field.value}
                      onValueChange={(value) =>
                        field.onChange(typeof value === "string" ? value : "")
                      }
                    >
                      <SelectTrigger
                        id={roleId}
                        ref={field.ref}
                        onBlur={field.onBlur}
                        aria-invalid={fieldState.invalid}
                        className={cn(
                          "h-11! w-full rounded-lg border-input",
                          !selected && "text-muted-foreground",
                        )}
                      >
                        <span>{selected ?? "Role"}</span>
                      </SelectTrigger>
                      <SelectContent>
                        {roles.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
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
              disabled={
                form.formState.isSubmitting ||
                teams.length === 0 ||
                roles.length === 0
              }
              className="h-10! w-auto! rounded-lg px-5 text-base! font-medium!"
            >
              Send invitation
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
