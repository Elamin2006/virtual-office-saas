"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { PATHS } from "@/app/router/paths";
import { VerifyOtpForm } from "@/features/auth/components/verify-otp-form";
import { useTranslation } from "@/i18n/use-translation";

export default function VerifyOtpPage() {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="verify-otp-title" className="w-full">
      <Link
        href={PATHS.forgotPassword}
        className="body-sm-medium inline-flex items-center gap-2 text-gray-500 transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
        {t("changeNumber")}
      </Link>

      <h1
        id="verify-otp-title"
        className="mt-[clamp(0.5rem,calc(5.33dvh-1.5rem),1.5rem)] text-heading-32 font-bold"
      >
        {t("forgotPasswordTitle")}
      </h1>

      <p className="body-md-regular mt-[clamp(0.5rem,calc(5.33dvh-1.5rem),1.5rem)] max-w-100 text-gray-500">
        {t("verifyOtpDescription")}
      </p>

      <div className="mt-[clamp(0.5rem,calc(5.33dvh-1.5rem),1.5rem)]">
        <VerifyOtpForm />
      </div>
    </section>
  );
}
