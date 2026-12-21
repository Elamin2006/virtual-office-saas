"use client";

import { MARKETING_BRANDS } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";

import { Container } from "@/components/shared/container";

const TRUSTED_BY_HEADING_ID = "marketing-trusted-by-heading";

export function TrustedByStrip() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby={TRUSTED_BY_HEADING_ID}
      className="border-y border-slate-200/70 bg-slate-50/70"
    >
      <Container className="py-7 sm:py-8">
        <h2 id={TRUSTED_BY_HEADING_ID} className="sr-only">
          {t("marketingHome.trustedBy.label")}
        </h2>

        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-12">
          {MARKETING_BRANDS.map((brand) => (
            <li
              key={brand}
              className="text-sm font-semibold tracking-tight text-slate-400 sm:text-base"
            >
              {brand}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
