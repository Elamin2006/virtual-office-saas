"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button, buttonVariants } from "@/components/ui/button";
import { login } from "@/features/auth/action/auth-actions";
import { LoginOtpStep } from "@/features/auth/components/login-otp-step";
import { PasswordField } from "@/features/auth/components/password-field";
import { PhoneNumberField } from "@/features/auth/components/phone-number-field";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { buildAuthorizationSession } from "@/features/auth/lib/authorization";
import { buildInternationalPhone } from "@/features/auth/lib/phone";
import { getSafeNextPath } from "@/features/auth/lib/redirect";
import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/schemas/login.schema";
import type { AuthUser } from "@/features/auth/types/auth";
import { useTranslation } from "@/i18n/use-translation";
import { getFirstFieldError, isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";
import { useAppDispatch } from "@/stores/hooks";
import { loginSuccess } from "@/stores/slices/auth-slice";
import {
  clearAuthorizationSession,
  setAuthorizationSession,
} from "@/stores/slices/authorization-slice";

export function LoginForm() {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  const [nextPath] = useState(() => {
    if (typeof window === "undefined") {
      return getSafeNextPath(null);
    }

    return getSafeNextPath(
      new URLSearchParams(window.location.search).get("next"),
    );
  });

  const [step, setStep] = useState<"credentials" | "two_factor">(
    "credentials",
  );
  const [twoFactorPhone, setTwoFactorPhone] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      countryCode: "EG",
      phone: "",
      password: "",
    },
  });

  function handleAuthenticated(user: AuthUser) {
    queryClient.setQueryData(authQueryKeys.me, user);
    dispatch(loginSuccess(user));

    const authorizationSession = buildAuthorizationSession(user);

    if (authorizationSession) {
      dispatch(setAuthorizationSession(authorizationSession));
    } else {
      dispatch(clearAuthorizationSession());
    }

    router.replace(nextPath);
  }

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (result, variables) => {
      if (result.status === "two_factor_required") {
        setTwoFactorPhone(variables.phone);
        setStep("two_factor");
        setFormError(null);
        return;
      }

      handleAuthenticated(result.user);
    },
    onError: (error) => {
      if (!isApiError(error)) {
        setFormError(t("networkError"));
        return;
      }

      const phoneError = getFirstFieldError(error, "phone");
      const passwordError = getFirstFieldError(error, "password");

      if (phoneError) {
        form.setError("phone", { type: "server", message: phoneError });
      }

      if (passwordError) {
        form.setError("password", {
          type: "server",
          message: passwordError,
        });
      }

      if (!phoneError && !passwordError) {
        setFormError(
          error.status === 429
            ? t("tooManyRequests")
            : error.message || t("genericError"),
        );
      }
    },
  });

  async function onSubmit(values: LoginFormValues) {
    setFormError(null);
    form.clearErrors(["phone", "password"]);

    const phone = buildInternationalPhone(values.countryCode, values.phone);

    await loginMutation
      .mutateAsync({
        phone,
        country: values.countryCode,
        password: values.password,
      })
      .catch(() => undefined);
  }

  if (step === "two_factor") {
    return (
      <LoginOtpStep
        phone={twoFactorPhone}
        onBack={() => {
          setStep("credentials");
          setFormError(null);
        }}
        onAuthenticated={handleAuthenticated}
      />
    );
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
        href="/forgot-password"
        className="body-sm-medium mt-[clamp(0.5rem,calc(5.33dvh-1.5rem),1.5rem)] self-end text-(--action-text-default) hover:text-(--action-text-hover)"
      >
        {t("forgotPassword")}
      </Link>

      {formError && (
        <p
          role="alert"
          className="body-sm-medium mt-[clamp(0.5rem,calc(8dvh-2.5rem),2rem)] rounded-lg bg-destructive/5 px-3.5 py-3 text-destructive sm:pe-16"
        >
          {formError}
        </p>
      )}

      <Button
        type="submit"
        size="48"
        disabled={form.formState.isSubmitting || loginMutation.isPending}
        aria-busy={form.formState.isSubmitting || loginMutation.isPending}
        className="mt-[clamp(0.5rem,calc(8dvh-2.5rem),2rem)] h-[clamp(2.5rem,5.33dvh,3rem)]! w-full! text-body-lg! font-normal! lowercase"
      >
        {form.formState.isSubmitting || loginMutation.isPending
          ? t("loginSubmitting")
          : t("login")}
      </Button>

      <div className="mt-[clamp(0.5rem,calc(4.67dvh-1.25rem),1.375rem)] flex items-center gap-3">
        <span aria-hidden="true" className="h-px flex-1 bg-gray-300" />

        <span className="body-sm-regular text-gray-500">{t("or")}</span>

        <span aria-hidden="true" className="h-px flex-1 bg-gray-300" />
      </div>

      <Link
        href="/register"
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
