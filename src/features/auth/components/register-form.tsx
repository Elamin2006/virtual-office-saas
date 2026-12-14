import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";

import {
  Building2,
  ChevronDown,
  LockKeyhole,
  Phone,
  UserRound,
  UsersRound,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

import { PATHS } from "@/app/router/paths";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordField } from "@/features/auth/components/password-field";
import {
  createRegisterSchema,
  type RegisterFormValues,
} from "@/features/auth/schemas/register.schema";
import { useTranslation } from "@/i18n/use-translation";

export function RegisterForm() {
   const { t, language } = useTranslation();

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

  function onSubmit(values: RegisterFormValues) {
    console.info("Registration form submitted:", values);
  }

  const { errors } = form.formState;

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex h-full min-h-0 flex-col gap-[clamp(0.35rem,1dvh,0.75rem)]"
    >
      {form.formState.isSubmitSuccessful && (
        <div
          role="status"
                  className="flex items-start gap-2 rounded-lg border border-emerald-200
           bg-emerald-50 p-2.5 text-emerald-800 dark:border-emerald-900
            dark:bg-emerald-950/30 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />

          <div>
            <p className="text-xs font-semibold">{t("register.title")}</p>

            <p className="mt-0.5 text-xs leading-4">
              {t("register.description")}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-x-3 gap-y-4">
        {/* Company name */}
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

        {/* Full name */}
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

        {/* Phone number */}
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

        {/* Password */}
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

        {/* Confirm password */}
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

        {/* Student count */}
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

              <option value="51-100">
                {t("register.options.studentCount.51-100")}
              </option>

              <option value="100+">
                {t("register.options.studentCount.100+")}
              </option>
            </select>

            <ChevronDown className="pointer-events-none absolute inset-e-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>

          <FieldError>{errors.studentCount?.message}</FieldError>
        </Field>
      </div>

      {/* Terms and conditions */}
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

      {/* Submit */}
      <Button
        type="submit"
        size="56"
        disabled={form.formState.isSubmitting}
        className="h-[clamp(2.5rem,5dvh,3rem)]! w-full! max-w-none! mt-5 shrink-0"
      >
        {form.formState.isSubmitting
          ? t("register.actions.submitting")
          : t("register.actions.submit")}
      </Button>

      {/* Login navigation */}
      <p className="text-center text-xs leading-5 text-muted-foreground">
        {t("register.actions.alreadyHaveAccount")}{" "}
        <Link
          to={PATHS.login}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t("register.actions.login")}
        </Link>
      </p>
    </form>
  );
}
