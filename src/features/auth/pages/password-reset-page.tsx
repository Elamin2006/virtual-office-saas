"use client";

import { Check } from "lucide-react";
import Link from "next/link";

import { PATHS } from "@/app/router/paths";
import { buttonVariants } from "@/components/ui/button";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

export default function PasswordResetPage() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="password-reset-title"
      className="flex w-full flex-col items-center text-center"
    >
      <Check
        aria-hidden="true"
        className="size-4 text-emerald-600"
        strokeWidth={2.5}
      />

      <h1 id="password-reset-title" className="mt-8 text-heading-32 font-bold">
        {t("passwordResetSuccessTitle")}
      </h1>

      <p className="body-md-regular mt-6 max-w-100 text-gray-500">
        {t("passwordResetSuccessDescription")}
      </p>

      <Link
        href={PATHS.login}
        className={cn(
          buttonVariants({ variant: "primary", size: "48" }),
          "mt-8 h-12! w-full! text-body-lg! font-normal! lowercase",
        )}
      >
        {t("backToLogin")}
      </Link>
    </section>
  );
}
