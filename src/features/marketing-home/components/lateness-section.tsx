"use client";

import { Check } from "lucide-react";

import { MARKETING_LATENESS_POINTS } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";

import { Container } from "@/components/shared/container";

const LATENESS_HEADING_ID = "marketing-lateness-heading";

const LATENESS_CELLS = [
  {
    labelKey: "marketingHome.lateness.card.scheduledLabel",
    valueKey: "marketingHome.lateness.card.scheduledValue",
  },
  {
    labelKey: "marketingHome.lateness.card.graceLabel",
    valueKey: "marketingHome.lateness.card.graceValue",
  },
  {
    labelKey: "marketingHome.lateness.card.joinLabel",
    valueKey: "marketingHome.lateness.card.joinValue",
  },
] as const;

export function LatenessSection() {
  const { t } = useTranslation();

  return (
    <section aria-labelledby={LATENESS_HEADING_ID} className="bg-white">
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_600px] lg:gap-16 lg:py-[88px]">
        <div className="max-w-130">
          <h2
            id={LATENESS_HEADING_ID}
            className="text-[32px] font-bold leading-9 tracking-[-0.02em] text-[#1D2430]"
          >
            {t("marketingHome.lateness.title")}
          </h2>

          <p className="mt-5 text-[18px] leading-6.75 text-[#46536A]">
            {t("marketingHome.lateness.description")}
          </p>

          <ul className="mt-5 max-w-108 space-y-3">
            {MARKETING_LATENESS_POINTS.map((pointKey) => (
              <li key={pointKey} className="flex items-start gap-3">
                <span className="mt-px flex size-5 shrink-0 items-center justify-center rounded-md
                 bg-[#2667F5] text-white">
                  <Check
                    aria-hidden="true"
                    strokeWidth={3}
                    className="size-3.5"
                  />
                </span>

                <span className="text-[16px] leading-5.5 text-[#1E293B]">
                  {t(pointKey)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="rounded-[28px] bg-[#EEEAFD] px-6 py-12">
          <div className="rounded-2xl border border-[#232B3A] bg-[#FAFAFC] p-6">
            <dl className="grid grid-cols-3 gap-2.5">
              {LATENESS_CELLS.map((cell) => (
                <div key={cell.labelKey}>
                  <dt className="text-[12px] leading-4 text-[#64748B]">
                    {t(cell.labelKey)}
                  </dt>

                  <dd className="mt-2 flex h-11 items-center rounded-lg bg-[#EEEFF2] px-3 text-[16px] font-medium text-[#1F2937]">
                    {t(cell.valueKey)}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-3 flex items-center justify-between gap-4 rounded-xl bg-[#DEDAF5] px-4 py-3">
              <div className="flex flex-col gap-2.5">
                <span className="text-[56px] font-bold leading-14 tracking-[-0.02em] text-[#1E2430]">
                  {t("marketingHome.lateness.card.resultValue")}
                </span>

                <span className="text-[14px] leading-5 text-[#64748B]">
                  {t("marketingHome.lateness.card.resultUnit")}
                </span>
              </div>

              <div className="flex flex-col items-end gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5FF] px-2.5 py-1.5 text-[12px] font-semibold leading-4 text-[#C2610C]">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-[#C2610C]"
                  />
                  {t("marketingHome.lateness.card.status")}
                </span>

                <p className="text-[13px] leading-4.5 text-[#64748B]">
                  {t("marketingHome.lateness.card.resultFormula")}
                </p>
              </div>
            </div>
          </div>
        </figure>
      </Container>
    </section>
  );
}
