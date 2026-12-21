import Link from "next/link";
import { Check } from "lucide-react";

import { Container } from "@/components/shared/container";
import type { TranslationKey } from "@/i18n/translations";
import { SECURITY_PROTECTION_COLUMNS } from "@/features/marketing-security/data/security-content";

interface SecurityProtectionSectionProps {
  t: (key: TranslationKey) => string;
}

export function SecurityProtectionSection({
  t,
}: SecurityProtectionSectionProps) {
  const emailSubject = encodeURIComponent(
    t("marketingSecurity.vulnerability.emailSubject"),
  );

  return (
    <section className="bg-background py-16 text-foreground sm:py-20 lg:py-16">
      <Container>
        <h2 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t("marketingSecurity.protection.title")}
        </h2>

        <div className="mt-7 grid gap-4 lg:grid-cols-2">
          {SECURITY_PROTECTION_COLUMNS.map((column) => (
            <div
              key={column.id}
              className="flex flex-col justify-center gap-6 rounded-3xl bg-muted/80 p-5 sm:gap-7 
              sm:p-6 lg:p-7"
            >
              {column.itemKeys.map((itemKey) => (
                <div key={itemKey} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex size-9 shrink-0 items-center justify-center 
                  rounded-full bg-linear-to-b from-violet-500 to-sky-600 text-white
                  shadow-sm"
                  >
                    <Check
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={2}
                    />
                  </span>

                  <p className="pt-1.5 text-sm leading-6 text-foreground">
                    {t(itemKey)}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div
          className="mt-5 flex flex-col gap-5 rounded-3xl bg-muted/80 px-6 py-6 sm:flex-row 
        sm:items-center sm:justify-between sm:px-10"
        >
          <div>
            <h3 className="text-lg font-bold text-foreground">
              {t("marketingSecurity.vulnerability.title")}
            </h3>

            <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">
              {t("marketingSecurity.vulnerability.description")}
            </p>
          </div>

          <Link
            href={`mailto:security@cirvo.app?subject=${emailSubject}`}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border 
            border-border bg-background px-4 text-sm font-medium text-foreground transition-colors
             hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 
             focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {t("marketingSecurity.vulnerability.action")}
          </Link>
        </div>
      </Container>
    </section>
  );
}
