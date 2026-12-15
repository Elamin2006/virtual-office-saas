"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";

import { PATHS } from "@/app/router/paths";
import { Button, buttonVariants } from "@/components/ui/button";
import { PasswordField } from "@/features/auth/components/password-field";
import { PhoneNumberField } from "@/features/auth/components/phone-number-field";
import { PENDING_COMPANY_NAME } from "@/features/auth/data/login-mock";
import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/schemas/login.schema";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const { t } = useTranslation();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      countryCode: "EG",
      phone: "",
      password: "",
    },
  });

  // Frontend demo only. No API request is performed.
  function onSubmit() {
    console.info("Login form submitted.");
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col"
    >
      <div className="flex flex-col gap-[clamp(0.5rem,calc(5.33dvh-1.5rem),1.5rem)]">
        <PhoneNumberField control={form.control} />

        <PasswordField
          control={form.control}
          name="password"
          id="login-password"
          label={t("password")}
          placeholder={t("passwordPlaceholder")}
          autoComplete="current-password"
          allowVisibilityToggle={true}
          translateError
          inputClassName="h-[clamp(2.5rem,5.33dvh,3rem)] border-gray-400 placeholder:text-sm placeholder:font-medium placeholder:text-foreground"
        />
      </div>

      <Link
        href={PATHS.forgotPassword}
        className="body-sm-medium mt-[clamp(0.5rem,calc(5.33dvh-1.5rem),1.5rem)] self-end text-(--action-text-default) hover:text-(--action-text-hover)"
      >
        {t("forgotPassword")}
      </Link>

      {PENDING_COMPANY_NAME && (
        <p className="body-sm-medium mt-[clamp(0.5rem,calc(8dvh-2.5rem),2rem)] rounded-lg bg-amber-600/5 px-3.5 py-3 text-amber-800 sm:pe-16">
          {t("pendingApproval").replace("{company}", PENDING_COMPANY_NAME)}
        </p>
      )}

      <Button
        type="submit"
        size="48"
        disabled={form.formState.isSubmitting}
        className="mt-[clamp(0.5rem,calc(8dvh-2.5rem),2rem)] h-[clamp(2.5rem,5.33dvh,3rem)]! w-full! text-body-lg! font-normal! lowercase"
      >
        {t("login")}
      </Button>

      {form.formState.isSubmitSuccessful && (
        <p
          role="status"
          className="body-sm-regular mt-2 text-center text-gray-500"
        >
          {t("formValidNotice")}
        </p>
      )}

      <div className="mt-[clamp(0.5rem,calc(4.67dvh-1.25rem),1.375rem)] flex items-center gap-3">
        <span aria-hidden="true" className="h-px flex-1 bg-gray-300" />

        <span className="body-sm-regular text-gray-500">{t("or")}</span>

        <span aria-hidden="true" className="h-px flex-1 bg-gray-300" />
      </div>

      <Link
        href={PATHS.register}
        className={cn(
          buttonVariants({ variant: "outline", size: "48" }),
          "mt-[clamp(0.5rem,calc(7.33dvh-2.25rem),1.875rem)] h-[clamp(2.5rem,5.33dvh,3rem)]! w-full! border border-gray-400 bg-transparent text-body-lg! font-normal! text-gray-500",
        )}
      >
        {t("registerCompany")}
      </Link>
      <p className="body-sm-regular mt-[clamp(0.5rem,calc(8dvh-2.5rem),2rem)] px-2 text-gray-500 sm:ps-13 sm:pe-18">
        {t("studentsNotice")}
      </p>
    </form>
  );
}
