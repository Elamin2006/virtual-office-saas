"use client";

import { Container } from "@/components/shared/container";
import { ABOUT_STATS } from "@/features/marketing-about/data/marketing-about-content";
import { useTranslation } from "@/i18n/use-translation";

export function AboutHeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-white via-slate-50/80 to-indigo-50/60">
      {/* Background decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 start-1/2 size-136 -translate-x-1/2 rounded-full bg-indigo-100/50 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 end-0 size-112 rounded-full bg-sky-100/60 blur-3xl"
      />

      <Container className="relative py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-indigo-100/80 px-4 py-1.5 text-xs font-semibold leading-4 text-indigo-700">
            {t("marketingAbout.hero.eyebrow")}
          </span>

          <h1 className="mt-5 text-heading-32 font-bold tracking-tight text-balance text-slate-950 sm:text-heading-48 lg:text-heading-56">
            {t("marketingAbout.hero.title")}
          </h1>

          <p className="body-md-regular mx-auto mt-5 max-w-xl text-slate-600 sm:body-lg-regular">
            {t("marketingAbout.hero.description")}
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {ABOUT_STATS.map((stat) => (
            <li
              key={stat.id}
              className="rounded-2xl border border-slate-200/80 bg-white px-4 py-6 text-center shadow-sm shadow-slate-950/[0.03] sm:py-7"
            >
              <p className="text-heading-32 font-bold tracking-tight text-indigo-600 sm:text-heading-40">
                {t(stat.valueKey)}
              </p>

              <p className="body-sm-regular mt-2 text-slate-600">
                {t(stat.labelKey)}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
