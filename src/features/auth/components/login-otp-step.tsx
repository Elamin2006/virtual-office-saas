"use client";

import { useMutation } from "@tanstack/react-query";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import {
  resendLoginCode,
  verifyLoginCode,
} from "@/features/auth/action/auth-actions";
import { OtpInput } from "@/features/auth/components/otp-input";
import type { AuthUser } from "@/features/auth/types/auth";
import { useTranslation } from "@/i18n/use-translation";
import { getFirstFieldError, isApiError } from "@/lib/api/errors";

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 30;

interface LoginOtpStepProps {
  phone: string;
  onBack: () => void;
  onAuthenticated: (user: AuthUser) => void;
}

function createEmptyCode(): string[] {
  return Array.from({ length: OTP_LENGTH }, () => "");
}

export function LoginOtpStep({
  phone,
  onBack,
  onAuthenticated,
}: LoginOtpStepProps) {
  const { t } = useTranslation();
  const [code, setCode] = useState<string[]>(createEmptyCode);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [resendSeconds, setResendSeconds] = useState(RESEND_COOLDOWN_SECONDS);

  const verifyMutation = useMutation({
    mutationFn: verifyLoginCode,
    onSuccess: (user) => {
      onAuthenticated(user);
    },
    onError: (error) => {
      if (isApiError(error)) {
        setErrorMessage(getFirstFieldError(error, "code") ?? error.message);
      } else {
        setErrorMessage(t("networkError"));
      }
    },
  });

  const resendMutation = useMutation({
    mutationFn: resendLoginCode,
    onSuccess: (message) => {
      setStatusMessage(message || t("resendSent"));
      setResendSeconds(RESEND_COOLDOWN_SECONDS);
      setErrorMessage(null);
    },
    onError: (error) => {
      if (isApiError(error)) {
        setErrorMessage(
          error.status === 429 ? t("tooManyRequests") : error.message,
        );
      } else {
        setErrorMessage(t("networkError"));
      }
    },
  });

  useEffect(() => {
    if (resendSeconds <= 0) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setResendSeconds((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [resendSeconds]);

  const isCodeComplete = code.every((digit) => /^\d$/.test(digit));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    if (!isCodeComplete) {
      setErrorMessage(t("invalidOtp"));
      return;
    }

    if (verifyMutation.isPending) {
      return;
    }

    verifyMutation.mutate(code.join(""));
  }

  function handleResend() {
    if (resendMutation.isPending || resendSeconds > 0) {
      return;
    }

    setErrorMessage(null);
    setStatusMessage(null);
    resendMutation.mutate();
  }

  function handleCodeChange(nextCode: string[]) {
    setCode(nextCode);
    setErrorMessage(null);
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col">
      <h2 className="text-heading-20 font-bold">{t("loginOtpTitle")}</h2>

      <p className="body-sm-regular mt-2 max-w-95 text-gray-500">
        {t("loginOtpDescription").replace("{phone}", phone)}
      </p>

      <div className="mt-6 flex justify-end">
        <Field data-invalid={Boolean(errorMessage)}>
          <OtpInput
            value={code}
            onChange={handleCodeChange}
            length={OTP_LENGTH}
            label={t("verificationCode")}
            invalid={Boolean(errorMessage)}
            disabled={verifyMutation.isPending}
            autoFocus
          />
        </Field>
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="body-sm-regular mt-4 rounded-lg border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-destructive"
        >
          {errorMessage}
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
        disabled={verifyMutation.isPending}
        aria-busy={verifyMutation.isPending}
        className="mt-6 h-[clamp(2.5rem,5.33dvh,3rem)]! w-full! text-body-lg! font-normal! lowercase"
      >
        {verifyMutation.isPending
          ? t("loginOtpVerifying")
          : t("loginOtpVerify")}
      </Button>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={verifyMutation.isPending}
          className="body-sm-medium text-gray-500 transition-colors hover:text-foreground disabled:opacity-50"
        >
          {t("changeNumber")}
        </button>

        {resendSeconds > 0 ? (
          <span className="body-sm-regular text-gray-500">
            {t("resendIn").replace("{seconds}", String(resendSeconds))}
          </span>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            disabled={resendMutation.isPending}
            className="body-sm-medium text-(--action-text-default) transition-colors hover:text-(--action-text-hover) disabled:opacity-50"
          >
            {resendMutation.isPending
              ? t("sendingCode")
              : t("resendAction")}
          </button>
        )}
      </div>
    </form>
  );
}
