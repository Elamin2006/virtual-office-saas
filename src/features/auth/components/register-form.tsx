"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import {
  Building2,
  ChevronDown,
  CheckCircle2,
  LockKeyhole,
  Phone,
  UserRound,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { PATHS } from "@/lib/paths";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { registerCompany } from "@/features/auth/action/auth-actions";
import { COUNTRIES } from "@/features/auth/data/login-mock";
import { toE164 } from "@/features/auth/lib/phone";
import { PasswordField } from "@/features/auth/components/password-field";
import {
  createRegisterSchema,
  type RegisterFormValues,
} from "@/features/auth/schemas/register.schema";
import type { StudentCountRange } from "@/features/auth/types/auth";
import { useTranslation } from "@/i18n/use-translation";
import { getFirstFieldError, isApiError } from "@/lib/api/errors";

const FORM_FIELD_BY_API_FIELD: Record<string, keyof RegisterFormValues> = {
  company_name: "companyName",
  name: "fullName",
  phone: "phoneNumber",
  password: "password",
  password_confirmation: "confirmPassword",
  student_count: "studentCount",
  terms: "acceptTerms",
};

function getCountryIdForDialCode(dialCode: string): string | undefined {
  return COUNTRIES.find((country) => country.dialCode === dialCode)?.id;
}

export function RegisterForm() {
  const { t, language, translateError } = useTranslation();
  const [formError, setFormError] = useState<string | null>(null);

  const schema = useMemo(() => createRegisterSchema(t), [t]);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      companyName: "",
      fullName: "",
      phoneCountryCode: "+249",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
      studentCount: "21-50",
      acceptTerms: false,
    },
    mode: "onBlur",
  });

  const { clearErrors } = form;

  useEffect(() => {
    clearErrors();
  }, [language, clearErrors]);

  const registerMutation = useMutation({
    mutationFn: registerCompany,
    onSuccess: () => {
      setFormError(null);
    },
    onError: (error) => {
      if (!isApiError(error)) {
        setFormError(t("networkError"));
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

        if (formField === "acceptTerms") {
          form.setError("acceptTerms", {
            type: "server",
            message: translateError(message),
          });
        } else {
          form.setError(formField, {
            type: "server",
            message: translateError(message),
          });
        }
      }

      if (!hasFieldError) {
        setFormError(
          error.status === 429
            ? t("tooManyRequests")
            : translateError(error.message) || t("genericError"),
        );
      }
    },
  });

  async function onSubmit(values: RegisterFormValues) {
    setFormError(null);
    form.clearErrors();

    const country = getCountryIdForDialCode(values.phoneCountryCode);

    await registerMutation
      .mutateAsync({
        company_name: values.companyName.trim(),
        name: values.fullName.trim(),
        phone: toE164(values.phoneCountryCode, values.phoneNumber),
        ...(country ? { country } : {}),
        password: values.password,
        password_confirmation: values.confirmPassword,
        student_count: values.studentCount as StudentCountRange,
        terms: values.acceptTerms,
      })
      .catch(() => undefined);
  }

  const { errors } = form.formState;
  const isSubmitting = registerMutation.isPending;

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex h-full min-h-0 flex-col gap-[clamp(0.35rem,1dvh,0.75rem)]"
    >
      {registerMutation.isSuccess && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />

          <div>
            <p className="text-xs font-semibold">
              {t("registrationSuccessTitle")}
            </p>
            <p className="mt-0.5 text-xs leading-4">
              {t("registrationSuccessDescription")}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-x-3 gap-y-4">
        <Field data-invalid={Boolean(errors.companyName)}>
          <FieldLabel htmlFor="companyName">
            {t("register.fields.companyName")}
          </FieldLabel>

          <div className="relative min-w-0">
            <Building2 className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              id="companyName"
              autoComplete="organization"
              placeholder={t("register.placeholders.companyName")}
              aria-invalid={Boolean(errors.companyName)}
              className="h-[clamp(2.25rem,4.8dvh,2.75rem)] border-gray-400 ps-9 placeholder:text-xs"
              {...form.register("companyName")}
            />
          </div>

          <FieldError>{errors.companyName?.message}</FieldError>
        </Field>

        <Field data-invalid={Boolean(errors.fullName)}>
          <FieldLabel htmlFor="fullName">
            {t("register.fields.fullName")}
          </FieldLabel>

          <div className="relative min-w-0">
            <UserRound className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              id="fullName"
              autoComplete="name"
              placeholder={t("register.placeholders.fullName")}
              aria-invalid={Boolean(errors.fullName)}
              className="h-[clamp(2.25rem,4.8dvh,2.75rem)] border-gray-400 ps-9 placeholder:text-xs"
              {...form.register("fullName")}
            />
          </div>

          <FieldError>{errors.fullName?.message}</FieldError>
        </Field>

        <Field
          data-invalid={
            Boolean(errors.phoneCountryCode) || Boolean(errors.phoneNumber)
          }
          className="col-span-2"
        >
          <FieldLabel htmlFor="phoneNumber">
            {t("register.fields.phone")}
          </FieldLabel>

          <div dir="ltr" className="flex gap-2">
            <Input
              id="phoneCountryCode"
              type="tel"
              inputMode="tel"
              autoComplete="tel-country-code"
              aria-label={t("register.fields.phone")}
              placeholder="+249"
              aria-invalid={Boolean(errors.phoneCountryCode)}
              className="h-[clamp(2.25rem,4.8dvh,2.75rem)] w-20 shrink-0 border-gray-400 text-center placeholder:text-xs"
              {...form.register("phoneCountryCode")}
            />

            <div className="relative min-w-0 flex-1">
              <Phone className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="phoneNumber"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder={t("register.placeholders.phone")}
                aria-invalid={Boolean(errors.phoneNumber)}
                className="h-[clamp(2.25rem,4.8dvh,2.75rem)] border-gray-400 ps-9 placeholder:text-xs"
                {...form.register("phoneNumber")}
              />
            </div>
          </div>

          <FieldError>
            {errors.phoneCountryCode?.message || errors.phoneNumber?.message}
          </FieldError>
        </Field>

        <PasswordField
          control={form.control}
          name="password"
          id="password"
          label={t("register.fields.password")}
          placeholder={t("register.placeholders.password")}
          autoComplete="new-password"
          leadingIcon={<LockKeyhole className="size-4" />}
          inputClassName="h-[clamp(2.25rem,4.8dvh,2.75rem)] border-gray-400 ps-9 placeholder:text-xs"
        />

        <PasswordField
          control={form.control}
          name="confirmPassword"
          id="confirmPassword"
          label={t("register.fields.confirmPassword")}
          placeholder={t("register.placeholders.confirmPassword")}
          autoComplete="new-password"
          leadingIcon={<LockKeyhole className="size-4" />}
          inputClassName="h-[clamp(2.25rem,4.8dvh,2.75rem)] border-gray-400 ps-9 placeholder:text-xs"
        />

        <Field
          data-invalid={Boolean(errors.studentCount)}
          className="col-span-2"
        >
          <FieldLabel htmlFor="studentCount">
            {t("register.fields.studentCount")}
          </FieldLabel>

          <div className="relative">
            <UsersRound className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <select
              id="studentCount"
              aria-invalid={Boolean(errors.studentCount)}
              className="h-[clamp(2.25rem,4.8dvh,2.75rem)] w-full appearance-none rounded-lg border border-gray-400 bg-background ps-9 pe-9 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20"
              {...form.register("studentCount")}
            >
              <option value="1-20">
                {t("register.options.studentCount.1-20")}
              </option>
              <option value="21-50">
                {t("register.options.studentCount.21-50")}
              </option>
              <option value="51-200">
                {t("register.options.studentCount.51-200")}
              </option>
              <option value="201+">
                {t("register.options.studentCount.201+")}
              </option>
            </select>

            <ChevronDown className="pointer-events-none absolute inset-e-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>

          <FieldError>{errors.studentCount?.message}</FieldError>
        </Field>
      </div>

      <Field data-invalid={Boolean(errors.acceptTerms)} className="gap-1">
        <div className="flex items-start gap-2">
          <input
            id="acceptTerms"
            type="checkbox"
            className="mt-1 size-4 shrink-0 cursor-pointer rounded border-input accent-primary"
            aria-invalid={Boolean(errors.acceptTerms)}
            {...form.register("acceptTerms")}
          />

          <label
            htmlFor="acceptTerms"
            className="cursor-pointer text-xs leading-5 text-muted-foreground"
          >
            {t("register.terms.agreement")}{" "}
            <span className="font-medium text-foreground">
              {t("register.terms.terms")}
            </span>{" "}
            {t("register.terms.and")}{" "}
            <span className="font-medium text-foreground">
              {t("register.terms.privacy")}
            </span>
          </label>
        </div>

        <FieldError>{errors.acceptTerms?.message}</FieldError>
      </Field>

      {formError && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs leading-5 text-destructive"
        >
          {formError}
        </p>
      )}

      <Button
        type="submit"
        size="56"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="mt-5 h-[clamp(2.5rem,5dvh,3rem)]! w-full! max-w-none! shrink-0"
      >
        {isSubmitting
          ? t("register.actions.submitting")
          : t("register.actions.submit")}
      </Button>

      <p className="text-center text-xs leading-5 text-muted-foreground">
        {t("register.actions.alreadyHaveAccount")}{" "}
        <Link
          href={PATHS.login}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t("register.actions.login")}
        </Link>
      </p>
    </form>
  );
}
