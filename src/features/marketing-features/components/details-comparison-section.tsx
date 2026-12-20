"use client";

import {
  BadgeCheck,
  ChartLine,
  Check,
  History,
  Link2,
  X,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import {
  DETAIL_COMPARISON_ROWS,
  type DetailComparisonRowId,
} from "@/features/marketing-features/data/marketing-features-content";
import { useTranslation } from "@/i18n/use-translation";

const DETAILS_HEADING_ID = "marketing-features-details-heading";

const USUAL_ROW_ICONS: Record<DetailComparisonRowId, LucideIcon> = {
  reconnects: Link2,
  verification: BadgeCheck,
  corrections: History,
  measured: ChartLine,
};

export function DetailsComparisonSection() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby={DETAILS_HEADING_ID}
      className="bg-slate-100/80"
    >
      <Container className="py-16 sm:py-20 lg:py-22">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id={DETAILS_HEADING_ID}
            className="text-heading-24 font-bold tracking-tight text-slate-950 sm:text-heading-32"
          >
            {t("marketingFeatures.details.title")}
          </h2>

          <p className="body-sm-regular mt-2.5 text-slate-600 sm:body-md-regular">
            {t("marketingFeatures.details.description")}
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-2">
          <article className="rounded-2xl bg-white p-5 shadow-sm shadow-slate-950/[0.03] sm:p-7">
            <h3 className="text-center text-body-lg-medium font-semibold text-slate-950">
              {t("marketingFeatures.details.usualTitle")}
            </h3>

            <ul className="mt-6 space-y-5">
              {DETAIL_COMPARISON_ROWS.map((row) => {
                const Icon = USUAL_ROW_ICONS[row.id];

                return (
                  <li
                    key={row.id}
                    className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-3"
                  >
                    <div className="flex items-center gap-2.5 sm:w-46 sm:shrink-0">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                        <Icon
                          aria-hidden="true"
                          className="size-3.5"
                          strokeWidth={1.9}
                        />
                      </span>

                      <span className="text-xs font-semibold leading-4.5 text-slate-800">
                        {t(row.labelKey)}
                      </span>

                      <X
                        aria-hidden="true"
                        className="ms-auto size-4 shrink-0 text-rose-500 sm:ms-0"
                        strokeWidth={2}
                      />
                    </div>

                    <p className="text-xs leading-5 text-slate-500 sm:pt-1.5">
                      {t(row.oldKey)}
                    </p>
                  </li>
                );
              })}
            </ul>
          </article>

          <article className="rounded-2xl bg-slate-950 p-5 text-white shadow-sm shadow-slate-950/10 sm:p-7">
            <h3 className="text-center text-body-lg-medium font-semibold text-white">
              {t("marketingFeatures.details.cirvoTitle")}
            </h3>

            <ul className="mt-6 space-y-5">
              {DETAIL_COMPARISON_ROWS.map((row) => (
                <li key={row.id} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white">
                    <Check
                      aria-hidden="true"
                      className="size-3"
                      strokeWidth={3}
                    />
                  </span>

                  <p className="text-xs leading-5 text-slate-200">
                    {t(row.cirvoKey)}
                  </p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
