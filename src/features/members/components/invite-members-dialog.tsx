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
  MEMBERS_DEMO_ORGANIZATION_NAME,
  MEMBER_ROLES,
  MEMBER_TEAMS,
  type MemberRole,
  type MemberTeam,
} from "@/features/members/data/members-mock";
import {
  inviteMembersSchema,
  parsePhoneLines,
  type InviteMembersFormValues,
} from "@/features/members/schemas/invite-members.schema";
import { cn } from "@/lib/utils";

export interface InviteMembersResult {
  count: number;
  team: MemberTeam;
  role: MemberRole;
}

interface InviteMembersDialogProps {
  onClose: () => void;
  onSubmitted: (result: InviteMembersResult) => void;
}

const PHONE_PLACEHOLDER = "+20 10 5555 0101\n+20 11 5555 0202";

export function InviteMembersDialog({
  onClose,
  onSubmitted,
}: InviteMembersDialogProps) {
  const form = useForm<InviteMembersFormValues>({
    resolver: zodResolver(inviteMembersSchema),
    defaultValues: {
      // Demo draft mirrors the supplied design so the dialog is easy to preview.
      phoneNumbers: PHONE_PLACEHOLDER,
      team: "",
      role: "",
    },
  });

  const phoneNumbersId = useId();
  const teamId = useId();
  const roleId = useId();

  const phoneNumbersError = form.formState.errors.phoneNumbers?.message;

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  function onSubmit(values: InviteMembersFormValues) {
    const team = MEMBER_TEAMS.find((option) => option === values.team);
    const role = MEMBER_ROLES.find((option) => option === values.role);

    if (!team || !role) {
      return;
    }

    // Frontend demonstration only. No SMS is sent and no API request is performed.
    onSubmitted({
      count: parsePhoneLines(values.phoneNumbers).length,
      team,
      role,
    });
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[576px]">
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle className="text-heading-24">Invite members</DialogTitle>

          <DialogDescription className="mt-1.5">
            They&rsquo;ll get an SMS invite to join{" "}
            {MEMBERS_DEMO_ORGANIZATION_NAME}.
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
                const selected = MEMBER_TEAMS.find(
                  (option) => option === field.value,
                );

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={teamId} className="sr-only">
                      Team
                    </FieldLabel>

                    <Select
                      name={field.name}
                      value={field.value === "" ? null : field.value}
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
                        className={cn(
                          "h-11! w-full rounded-lg border-input",
                          !selected && "text-muted-foreground",
                        )}
                      >
                        <span>{selected ?? "Team"}</span>
                      </SelectTrigger>

                      <SelectContent>
                        {MEMBER_TEAMS.map((option) => (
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
                const selected = MEMBER_ROLES.find(
                  (option) => option === field.value,
                );

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={roleId} className="sr-only">
                      Role
                    </FieldLabel>

                    <Select
                      name={field.name}
                      value={field.value === "" ? null : field.value}
                      onValueChange={(value) =>
                        field.onChange(
                          typeof value === "string" ? value : "",
                        )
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
                        {MEMBER_ROLES.map((option) => (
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
              disabled={form.formState.isSubmitting}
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
