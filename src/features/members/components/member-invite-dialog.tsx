"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useId, useState } from "react";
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
  ORG_ROLE_LABELS,
} from "@/features/auth/lib/membership";
import {
  MEMBER_ROLES,
  isOrgRole,
  type MemberRecord,
} from "@/features/members/api/members-api";
import { useCreateMember } from "@/features/members/hooks/use-members";
import { getMemberActionErrorMessage } from "@/features/members/lib/member-display";
import {
  memberInviteSchema,
  type MemberInviteFormValues,
} from "@/features/members/schemas/member-invite.schema";
import { getFirstFieldError, isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const FORM_FIELD_BY_API_FIELD: Record<
  string,
  keyof MemberInviteFormValues
> = {
  name: "name",
  phone: "phone",
  country: "country",
  role: "role",
};

interface MemberInviteDialogProps {
  organizationId: string;
  organizationName: string;
  onClose: () => void;
  onInvited: (member: MemberRecord) => void;
}

export function MemberInviteDialog({
  organizationId,
  organizationName,
  onClose,
  onInvited,
}: MemberInviteDialogProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const createMutation = useCreateMember(organizationId);

  const form = useForm<MemberInviteFormValues>({
    resolver: zodResolver(memberInviteSchema),
    defaultValues: {
      name: "",
      phone: "",
      country: "",
      role: "",
    },
  });

  const nameId = useId();
  const phoneId = useId();
  const countryId = useId();
  const roleId = useId();
  const errors = form.formState.errors;
  const isPending = createMutation.isPending;

  function handleOpenChange(open: boolean) {
    if (!open && !isPending) {
      onClose();
    }
  }

  async function onSubmit(values: MemberInviteFormValues) {
    if (!isOrgRole(values.role) || isPending) {
      return;
    }

    setFormError(null);
    form.clearErrors();

    try {
      const created = await createMutation.mutateAsync({
        name: values.name,
        phone: values.phone,
        ...(values.country ? { country: values.country } : {}),
        role: values.role,
      });

      onInvited(created);
    } catch (error) {
      if (!isApiError(error)) {
        setFormError(
          "We couldn't send the invitation. Check your connection and try again.",
        );
        return;
      }

      let hasFieldError = false;

      for (const [apiField, formField] of Object.entries(
        FORM_FIELD_BY_API_FIELD,
      )) {
        const message = getFirstFieldError(error, apiField);

        if (!message) {
          continue;
        }

        hasFieldError = true;
        form.setError(formField, {
          type: "server",
          message,
        });
      }

      if (!hasFieldError) {
        setFormError(
          getMemberActionErrorMessage(
            error,
            "We couldn't send the invitation. Please try again.",
          ),
        );
      }
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle className="text-heading-24">Invite member</DialogTitle>

          <DialogDescription className="mt-1.5">
            They’ll receive an SMS invitation to join {organizationName}.
            Inviting a member uses one seat on the organization&apos;s plan.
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
            <FieldLabel htmlFor={nameId}>Full name</FieldLabel>
            <Input
              id={nameId}
              autoComplete="name"
              placeholder="e.g. Omar Haddad"
              maxLength={120}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${nameId}-error` : undefined}
              className="h-11!"
              {...form.register("name")}
            />
            <FieldError id={`${nameId}-error`}>
              {errors.name?.message}
            </FieldError>
          </Field>

          <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_140px]">
            <Field data-invalid={Boolean(errors.phone)}>
              <FieldLabel htmlFor={phoneId}>Phone number</FieldLabel>
              <Input
                id={phoneId}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+201000000000"
                maxLength={20}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? `${phoneId}-error` : `${phoneId}-hint`
                }
                className="h-11!"
                {...form.register("phone")}
              />
              {errors.phone ? (
                <FieldError id={`${phoneId}-error`}>
                  {errors.phone.message}
                </FieldError>
              ) : (
                <p
                  id={`${phoneId}-hint`}
                  className="body-xs-regular text-muted-foreground"
                >
                  International format with country code.
                </p>
              )}
            </Field>

            <Field data-invalid={Boolean(errors.country)}>
              <FieldLabel htmlFor={countryId}>Country</FieldLabel>
              <Input
                id={countryId}
                autoComplete="country"
                autoCapitalize="characters"
                placeholder="EG"
                maxLength={2}
                aria-invalid={Boolean(errors.country)}
                aria-describedby={
                  errors.country ? `${countryId}-error` : `${countryId}-hint`
                }
                className="h-11! uppercase"
                {...form.register("country")}
              />
              {errors.country ? (
                <FieldError id={`${countryId}-error`}>
                  {errors.country.message}
                </FieldError>
              ) : (
                <p
                  id={`${countryId}-hint`}
                  className="body-xs-regular text-muted-foreground"
                >
                  Optional, 2 letters.
                </p>
              )}
            </Field>
          </div>

          <Controller
            control={form.control}
            name="role"
            render={({ field, fieldState }) => {
              const selected = MEMBER_ROLES.find(
                (option) => option === field.value,
              );

              return (
                <Field
                  data-invalid={fieldState.invalid}
                  className="mt-4 sm:max-w-[calc(50%-0.5rem)]"
                >
                  <FieldLabel htmlFor={roleId}>Role</FieldLabel>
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
                      <span>
                        {selected ? ORG_ROLE_LABELS[selected] : "Choose a role"}
                      </span>
                    </SelectTrigger>
                    <SelectContent>
                      {MEMBER_ROLES.map((roleOption) => (
                        <SelectItem key={roleOption} value={roleOption}>
                          {ORG_ROLE_LABELS[roleOption]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              );
            }}
          />

          <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="48"
              disabled={isPending}
              onClick={() => handleOpenChange(false)}
              className="h-10! w-auto! rounded-lg border border-slate-300 px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              size="48"
              disabled={isPending}
              aria-busy={isPending}
              className="h-10! w-auto! rounded-lg px-5 text-base! font-medium! disabled:opacity-60"
            >
              {isPending ? (
                <>
                  <LoaderCircle aria-hidden="true" className="animate-spin" />
                  Sending…
                </>
              ) : (
                "Send invitation"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
