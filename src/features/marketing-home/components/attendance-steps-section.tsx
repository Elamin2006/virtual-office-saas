"use client";

import { MARKETING_STEPS } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

import { Container } from "@/components/shared/container";
import { MarketingSectionHeading } from "./marketing-section-heading";

const STEPS_HEADING_ID = "marketing-attendance-steps-heading";

export function AttendanceStepsSection() {
  const { t } = useTranslation();

  return (
    <section
      id="features"
      aria-labelledby={STEPS_HEADING_ID}
      className="scroll-mt-20 bg-slate-50"
    >
      <Container className="py-16 sm:py-24">
        <MarketingSectionHeading
          headingId={STEPS_HEADING_ID}
          eyebrow={t("marketingHome.steps.eyebrow")}
          title={t("marketingHome.steps.title")}
          description={t("marketingHome.steps.description")}
          align="center"
        />

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {MARKETING_STEPS.map((step) => (
            <li
              key={step.number}
              className={cn(
                "rounded-2xl border p-6 transition-shadow hover:shadow-md",
                // step.surfaceClass,
              )}
            >
              <span
                className="flex size-9 items-center justify-center rounded-lg text-sm lg:text-[48px]
              font-bold text-blue-600 "
              >
                {step.number}
              </span>

              <h3 className="text-heading-20 mt-5 font-semibold text-slate-950">
                {t(step.titleKey)}
              </h3>

              <p className="body-sm-regular mt-2.5 text-slate-600">
                {t(step.descriptionKey)}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
