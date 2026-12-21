"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { PATHS } from "@/lib/paths";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import {
  requestPasswordResetCode,
  resetPassword,
} from "@/features/auth/action/auth-actions";
import { OtpInput } from "@/features/auth/components/otp-input";
import { PasswordField } from "@/features/auth/components/password-field";
import {
  clearPasswordResetTarget,
  readPasswordResetTarget,
  type PasswordResetTarget,
} from "@/features/auth/lib/password-reset-session";

import {
  OTP_CODE_LENGTH,
  verifyOtpSchema,
  type VerifyOtpFormValues,
} from "@/features/auth/schemas/verify-otp.schema";
import { useTranslation } from "@/i18n/use-translation";
import { getFirstFieldError, isApiError } from "@/lib/api/errors";

const RESEND_COOLDOWN_SECONDS = 30;
const CODE_ERROR_ID = "verify-otp-code-error";

function createEmptyCode() {
  return Array.from({ length: OTP_CODE_LENGTH }, () => "");
}

export function VerifyOtpForm() {
  const { t, translateError } = useTranslation();
  const router = useRouter();

  const [resendSeconds, setResendSeconds] = useState(RESEND_COOLDOWN_SECONDS);
  const [formError, setFormError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const form = useForm<VerifyOtpFormValues>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: {
      code: createEmptyCode(),
      password: "",
      confirmPassword: "",
    },
  });

  const code = useWatch({ control: form.control, name: "code" });
  const isCodeComplete =
    code.length === OTP_CODE_LENGTH && code.every((digit) => digit !== "");

  useEffect(() => {
    if (!readPasswordResetTarget()) {
      router.replace(PATHS.forgotPassword);
    }
  }, [router]);

  useEffect(() => {
    if (resendSeconds <= 0) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setResendSeconds((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [resendSeconds]);

  const resetMutation = useMutation({
    mutationFn: resetPassword,
    onSuccess: () => {
      clearPasswordResetTarget();
      router.replace(PATHS.passwordReset);
    },
    onError: (error) => {
      if (!isApiError(error)) {
        setFormError(t("networkError"));
        return;
      }

      let hasFieldError = false;

      const codeError = getFirstFieldError(error, "code");

      if (codeError) {
        hasFieldError = true;
        form.setError("code", {
          type: "server",
          message: translateError(codeError),
        });
      }

      const passwordError =
        getFirstFieldError(error, "password") ??
        getFirstFieldError(error, "password_confirmation");

      if (passwordError) {
        hasFieldError = true;
        form.setError("password", {
          type: "server",
          message: translateError(passwordError),
        });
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

  const resendMutation = useMutation({
    mutationFn: (resetTarget: PasswordResetTarget) =>
      requestPasswordResetCode({
        phone: resetTarget.phone,
        country: resetTarget.country,
      }),
    onSuccess: (message) => {
      setResendSeconds(RESEND_COOLDOWN_SECONDS);
      setStatusMessage(message || t("resetCodeSent"));
      setFormError(null);
    },
    onError: (error) => {
      if (!isApiError(error)) {
        setFormError(t("networkError"));
        return;
      }

      setFormError(
        error.status === 429
          ? t("tooManyRequests")
          : error.message || t("genericError"),
      );
    },
  });

  function requireResetTarget(): PasswordResetTarget | null {
    const storedTarget = readPasswordResetTarget();

    if (!storedTarget) {
      setFormError(t("resetSessionExpired"));
      router.replace(PATHS.forgotPassword);
    }

    return storedTarget;
  }

  async function onSubmit(values: VerifyOtpFormValues) {
    if (resetMutation.isPending) {
      return;
    }

    const target = requireResetTarget();

    if (!target) {
      return;
    }

    setFormError(null);
    setStatusMessage(null);
    form.clearErrors("code");

    await resetMutation
      .mutateAsync({
        code: values.code.join(""),
        password: values.password,
        password_confirmation: values.confirmPassword,
        phone: target.phone,
        country: target.country,
      })
      .catch(() => undefined);
  }

  function handleResend() {
    if (resendMutation.isPending || resendSeconds > 0) {
      return;
    }

    const target = requireResetTarget();

    if (!target) {
      return;
    }

    setFormError(null);
    setStatusMessage(null);
    resendMutation.mutate(target);
  }

  const isSubmitting = resetMutation.isPending;

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col"
    >
      <Controller
        control={form.control}
        name="code"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <OtpInput
              value={field.value}
              onChange={(nextValue) => {
                field.onChange(nextValue);
                setFormError(null);
              }}
              onBlur={field.onBlur}
              length={OTP_CODE_LENGTH}
              label={t("verificationCode")}
              describedBy={fieldState.error ? CODE_ERROR_ID : undefined}
              invalid={fieldState.invalid}
              disabled={isSubmitting}
              autoFocus
            />

            <FieldError id={CODE_ERROR_ID}>
              {fieldState.error?.message &&
                translateError(fieldState.error.message)}
            </FieldError>
          </Field>
        )}
      />

      <div className="mt-10">
        <PasswordField
          control={form.control}
          name="password"
          id="verify-otp-password"
          label={t("newPassword")}
          placeholder={t("newPasswordPlaceholder")}
          autoComplete="new-password"
          allowVisibilityToggle={false}
          translateError
          inputClassName="h-12 rounded-lg border-gray-400"
        />
      </div>

      <div className="mt-4">
        <PasswordField
          control={form.control}
          name="confirmPassword"
          id="verify-otp-confirm-password"
          label={t("confirmNewPassword")}
          placeholder={t("confirmNewPasswordPlaceholder")}
          autoComplete="new-password"
          allowVisibilityToggle={false}
          translateError
          inputClassName="h-12 rounded-lg border-gray-400"
        />
      </div>

      {formError && (
        <p
          role="alert"
          className="body-sm-regular mt-4 rounded-lg border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-destructive"
        >
          {formError}
        </p>
      )}

      {statusMessage && (
        <p
          role="status"
          className="body-sm-regular mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300"
        >
          {statusMessage}
        </p>
      )}

      <Button
        type="submit"
        size="48"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="mt-8 h-12! w-full! text-body-lg! font-normal!"
      >
        {isSubmitting ? t("verifying") : t("verify")}
      </Button>

      {isCodeComplete && (
        <p className="body-sm-regular mt-6 text-gray-500">
          {t("resendPrompt")}{" "}
          {resendSeconds > 0 ? (
            <span className="text-gray-600">
              {t("resendIn").replace("{seconds}", String(resendSeconds))}
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              disabled={resendMutation.isPending}
              className="font-medium text-(--action-text-default) underline-offset-2 hover:underline disabled:opacity-50"
            >
              {resendMutation.isPending
                ? t("sendingCode")
                : t("resendAction")}
            </button>
          )}
        </p>
      )}
    </form>
  );
}
