"use client";

import {
  CalendarCheck,
  ChartColumnIncreasing,
  Triangle,
} from "lucide-react";

import {
  ATTENDANCE_TIMELINE,
  REPORT_BAR_HEIGHTS,
} from "@/features/marketing-features/data/marketing-features-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

import { FeatureCardHeader } from "./feature-card-header";

const FEATURE_CARD_CLASSES =
  "flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-950/[0.03]";

export function SmartAttendanceCard() {
  const { t } = useTranslation();

  return (
    <article className={FEATURE_CARD_CLASSES}>
      <FeatureCardHeader
        icon={CalendarCheck}
        title={t("marketingFeatures.sixParts.attendance.title")}
        description={t("marketingFeatures.sixParts.attendance.description")}
      />

      <ol className="mt-5 space-y-4">
        {ATTENDANCE_TIMELINE.map((event, index) => (
          <li
            key={event.id}
            className="relative flex items-start justify-between gap-3 text-[13px] leading-5"
          >
            {index < ATTENDANCE_TIMELINE.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute left-[2.5px] top-2.5 h-[calc(100%+1rem)] w-px bg-slate-200"
              />
            ) : null}

            <span className="flex min-w-0 items-start gap-2.5 text-slate-700">
              <span
                aria-hidden="true"
                className={cn(
                  "relative z-10 mt-[7px] size-1.5 shrink-0 rounded-full",
                  event.dotClass,
                )}
              />
              <span className="max-w-[11.5rem]">{t(event.labelKey)}</span>
            </span>

            <span className="shrink-0 text-xs leading-5 tabular-nums text-slate-500">
              {event.time}
            </span>
          </li>
        ))}
      </ol>

      <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold leading-4 text-emerald-700">
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-emerald-500"
        />
        {t("marketingFeatures.sixParts.attendance.status")}
      </span>
    </article>
  );
}

export function ReportsCard() {
  const { t } = useTranslation();

  return (
    <article className={cn(FEATURE_CARD_CLASSES, "flex-1")}>
      <FeatureCardHeader
        icon={ChartColumnIncreasing}
        title={t("marketingFeatures.sixParts.reports.title")}
        description={t("marketingFeatures.sixParts.reports.description")}
      />

      <div className="mt-6 flex items-baseline gap-2">
        <span className="text-heading-32 font-bold tracking-tight text-slate-950">
          {t("marketingFeatures.sixParts.reports.value")}
        </span>

        <span className="inline-flex items-center gap-1 text-sm font-semibold leading-5 text-emerald-600">
          <Triangle
            aria-hidden="true"
            className="size-2.5 fill-current"
            strokeWidth={0}
          />
          {t("marketingFeatures.sixParts.reports.delta")}
        </span>
      </div>

      <p className="mt-1 text-xs leading-4 text-slate-500">
        {t("marketingFeatures.sixParts.reports.caption")}
      </p>

      <div className="mt-auto pt-6">
        <div
          role="img"
          aria-label={t("marketingFeatures.sixParts.reports.chartLabel")}
          className="flex h-32 items-end gap-3"
        >
          {REPORT_BAR_HEIGHTS.map((height, index) => (
            <span
              key={`${height}-${index}`}
              aria-hidden="true"
              style={{ height: `${height}%` }}
              className="flex-1 rounded-t-[4px] bg-linear-to-t from-blue-700 via-blue-500 to-sky-400"
            />
          ))}
        </div>
      </div>
    </article>
  );
}
