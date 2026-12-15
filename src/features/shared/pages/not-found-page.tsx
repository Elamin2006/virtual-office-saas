"use client";

import Link from "next/link";

import { PATHS } from "@/lib/paths";
import { useTranslation } from "@/i18n/use-translation";

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <section className="w-full max-w-md space-y-5 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          404
        </p>

        <h1 className="text-3xl font-bold tracking-tight">
          {t("notFoundTitle")}
        </h1>

        <p className="text-sm leading-6 text-muted-foreground">
          {t("notFoundDescription")}
        </p>

        <Link
          href={PATHS.root}
          className="button-base button-primary button-size-48"
        >
          {t("backToDashboard")}
        </Link>
      </section>
    </main>
  );
}
