"use client";

import { LoginForm } from "@/features/auth/components/login-form";
import { useTranslation } from "@/i18n/use-translation";

export default function LoginPage() {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="login-title">
      <h1 id="login-title" className="text-heading-32 font-bold">
        {t("login")}
      </h1>

      <p className="body-md-regular my-[clamp(0.5rem,calc(5.33dvh-1.5rem),1.5rem)] max-w-95 text-gray-500">
        {t("loginDescription")}
      </p>

      <LoginForm />
    </section>
  );
}
