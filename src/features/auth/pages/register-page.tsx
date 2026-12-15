import { RegisterForm } from "@/features/auth/components/register-form";
import { useTranslation } from "@/i18n/use-translation";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function RegisterPage() {
  const { t } = useTranslation();

  return (
    <section
      className="
        flex min-h-dvh w-full
        items-center justify-center
        bg-neutral-100
        lg:h-[calc(100dvh-2rem)]
        lg:min-h-0
      "
    >
      <div
        className="
            flex min-h-dvh w-full
            flex-col justify-center
            bg-neutral-100
            px-1 py-5
            sm:px-6 sm:py-8
            lg:h-full lg:min-h-0
            lg:max-w-2xl lg:px-10 lg:py-0
        "
      >
        <div className="mx-auto flex w-full max-w-xl flex-col">
          {/* Header */}
          <div className=" shrink-0">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Back to sign in
            </Link>
          </div>
          <div className=" shrink-0 mb-5">
            <h1 className=" text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t("register.title")}
            </h1>

            <p className="mt-2 text-sm leading-5 text-muted-foreground sm:text-base sm:leading-6">
              {t("register.description")}
            </p>
          </div>

          {/* Registration form */}
          <RegisterForm />
        </div>
      </div>
    </section>
  );
}
