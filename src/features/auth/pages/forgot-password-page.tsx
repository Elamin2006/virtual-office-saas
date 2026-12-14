import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { PhoneNumberField } from "@/features/auth/components/phone-number-field";
import type { LoginFormValues } from "@/features/auth/schemas/login.schema";
import { PATHS } from "@/app/router/paths";
import { useTranslation } from "@/i18n/use-translation";

export default function ForgotPasswordPage() {
  const { t } = useTranslation();
  const [codeSent, setCodeSent] = useState(false);

  const form = useForm<LoginFormValues>({
    defaultValues: {
      countryCode: "EG",
      phone: "",
      password: "",
    },
  });

  function handleSendCode(values: LoginFormValues) {
    const normalizedPhone = values.phone.replace(/\D/g, "");

    if (!/^\d{7,11}$/.test(normalizedPhone)) {
      form.setError("phone", {
        type: "validate",
        message: "invalidPhoneNumber",
      });

      setCodeSent(false);
      return;
    }

    console.log("Password reset code requested:", {
      countryCode: values.countryCode,
      phone: normalizedPhone,
    });

    setCodeSent(true);
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mx-auto w-full max-w-xl">
        {/* Back navigation */}
        <Link
          to={PATHS.login}
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          {t("backToLogin")}
        </Link>

        {/* Page heading */}
        <div className="mb-7">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("forgotPasswordTitle")}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-6 text-muted-foreground">
            {t("forgotPasswordDescription")}
          </p>
        </div>

        {/* Reset password form */}
        <form
          onSubmit={form.handleSubmit(handleSendCode)}
          className="flex flex-col gap-8"
          noValidate
        >
          <PhoneNumberField control={form.control} />

          <Button type="submit" size="48" className="h-13 w-full">
            {t("sendCode")}
          </Button>

          {codeSent && (
            <p role="status" className="text-sm font-medium text-green-600">
              {t("codeRequestMock")}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
