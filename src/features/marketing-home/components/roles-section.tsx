"use client";

import { MARKETING_ROLES } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";

import { Container } from "@/components/shared/container";
import { MarketingSectionHeading } from "./marketing-section-heading";

const ROLES_HEADING_ID = "marketing-roles-heading";

export function RolesSection() {
  const { t } = useTranslation();

  return (
    <section
      id="security"
      aria-labelledby={ROLES_HEADING_ID}
      className="relative scroll-mt-20 overflow-hidden bg-slate-950"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-24 top-0 size-[28rem] rounded-full bg-blue-600/20 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 bottom-0 size-[26rem] rounded-full bg-indigo-500/15 blur-3xl"
      />

      <Container className="relative py-16 sm:py-24">
        <MarketingSectionHeading
          headingId={ROLES_HEADING_ID}
          title={t("marketingHome.roles.title")}
          description={t("marketingHome.roles.description")}
          align="center"
          tone="dark"
        />

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {MARKETING_ROLES.map((role) => (
            <li
              key={role.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <h3 className="text-base font-semibold text-white">
                {t(role.nameKey)}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                {t(role.descriptionKey)}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
