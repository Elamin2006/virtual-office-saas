"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { PATHS } from "@/lib/paths";
import { Button } from "@/components/ui/button";
import { requestPasswordResetCode } from "@/features/auth/action/auth-actions";
import { PhoneNumberField } from "@/features/auth/components/phone-number-field";
import { savePasswordResetTarget } from "@/features/auth/lib/password-reset-session";
import { buildInternationalPhone } from "@/features/auth/lib/phone";
import {
  phoneFormSchema,
  type PhoneFormValues,
} from "@/features/auth/schemas/phone.schema";
import { useTranslation } from "@/i18n/use-translation";
import { getFirstFieldError, isApiError } from "@/lib/api/errors";

export default function ForgotPasswordPage() {
  const { t, translateError } = useTranslation();
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<PhoneFormValues>({
    resolver: zodResolver(phoneFormSchema),
    defaultValues: {
      countryCode: "EG",
      phone: "",
    },
  });

  const requestMutation = useMutation({
    mutationFn: requestPasswordResetCode,
    onSuccess: (_message, variables) => {
      savePasswordResetTarget({
        phone: variables.phone,
        country: variables.country as PhoneFormValues["countryCode"],
      });

      router.push(PATHS.verifyOtp);
    },
    onError: (error) => {
      if (!isApiError(error)) {
        setFormError(t("networkError"));
        return;
      }

      const phoneError = getFirstFieldError(error, "phone");

      if (phoneError) {
        form.setError("phone", {
          type: "server",
          message: translateError(phoneError),
        });
        return;
      }

      setFormError(
        error.status === 429
          ? t("tooManyRequests")
          : translateError(error.message) || t("genericError"),
      );
    },
  });

  async function handleSendCode(values: PhoneFormValues) {
    setFormError(null);
    form.clearErrors("phone");

    const phone = buildInternationalPhone(values.countryCode, values.phone);

    await requestMutation
      .mutateAsync({
        phone,
        country: values.countryCode,
      })
      .catch(() => undefined);
  }

  const isSubmitting = requestMutation.isPending;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mx-auto w-full max-w-xl">
        <Link
          href={PATHS.login}
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4 rtl:rotate-180" />
          {t("backToLogin")}
        </Link>

        <div className="mb-7">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("forgotPasswordTitle")}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-6 text-muted-foreground">
            {t("forgotPasswordDescription")}
          </p>
        </div>

        <form
          onSubmit={form.handleSubmit(handleSendCode)}
          className="flex flex-col gap-8"
          noValidate
        >
          <PhoneNumberField control={form.control} />

          {formError && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-sm text-destructive"
            >
              {formError}
            </p>
          )}

          <Button
            type="submit"
            size="48"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="h-13 w-full"
          >
            {isSubmitting ? t("sendingCode") : t("sendCode")}
          </Button>
        </form>
      </div>
    </div>
  );
}
