import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { PATHS } from "@/app/router/paths";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { OtpInput } from "@/features/auth/components/otp-input";
import { PasswordField } from "@/features/auth/components/password-field";
import {
  OTP_CODE_LENGTH,
  verifyOtpSchema,
  type VerifyOtpFormValues,
} from "@/features/auth/schemas/verify-otp.schema";
import type { TranslationKey } from "@/i18n/translations";
import { useTranslation } from "@/i18n/use-translation";

const RESEND_COOLDOWN_SECONDS = 30;
const CODE_ERROR_ID = "verify-otp-code-error";

function createEmptyCode() {
  return Array.from({ length: OTP_CODE_LENGTH }, () => "");
}

export function VerifyOtpForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [resendSeconds, setResendSeconds] = useState(RESEND_COOLDOWN_SECONDS);

  const form = useForm<VerifyOtpFormValues>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: {
      code: createEmptyCode(),
      password: "",
    },
  });

  const code = useWatch({ control: form.control, name: "code" });
  const isCodeComplete =
    code.length === OTP_CODE_LENGTH && code.every((digit) => digit !== "");
  const isSubmitting = form.formState.isSubmitting;

  useEffect(() => {
    if (resendSeconds <= 0) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setResendSeconds((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [resendSeconds]);

  // Frontend demo only. No API request is performed.
  async function onSubmit(values: VerifyOtpFormValues) {
    if (form.formState.isSubmitting) {
      return;
    }

    console.info("OTP verification submitted:", {
      code: values.code.join(""),
    });

    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 1200);
    });

    navigate(PATHS.passwordReset, { replace: true });
  }

  function handleResend() {
    setResendSeconds(RESEND_COOLDOWN_SECONDS);
    console.info("Verification code resend requested (mock).");
  }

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
              onChange={field.onChange}
              onBlur={field.onBlur}
              length={OTP_CODE_LENGTH}
              label={t("verificationCode")}
              describedBy={fieldState.error ? CODE_ERROR_ID : undefined}
              invalid={fieldState.invalid}
              autoFocus
            />

            <FieldError id={CODE_ERROR_ID}>
              {fieldState.error?.message &&
                t(fieldState.error.message as TranslationKey)}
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

      <Button
        type="submit"
        size="48"
        aria-busy={isSubmitting}
        aria-disabled={isSubmitting}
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
              className="font-medium text-(--action-text-default) underline-offset-2 hover:underline"
            >
              {t("resendAction")}
            </button>
          )}
        </p>
      )}
    </form>
  );
}
