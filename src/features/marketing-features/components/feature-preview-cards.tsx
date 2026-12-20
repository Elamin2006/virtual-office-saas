"use client";

import {
  CalendarDays,
  CloudUpload,
  Globe,
  Link2,
  Lock,
  type LucideIcon,
} from "lucide-react";

import {
  ACCESS_LINK_ROWS,
  RECORDING_ROWS,
  SCHEDULE_DAY_BARS,
  type AccessLinkRowId,
  type ScheduleBarTone,
} from "@/features/marketing-features/data/marketing-features-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

import { FeatureCardHeader } from "./feature-card-header";

const FEATURE_CARD_CLASSES =
  "flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-950/[0.03]";

const RECORDING_UPLOAD_PROGRESS = 64;

const SCHEDULE_TONE_CLASSES: Record<ScheduleBarTone, string> = {
  violet: "bg-violet-500",
  sky: "bg-sky-400",
  blue: "bg-blue-700",
  teal: "bg-teal-600",
  none: "bg-transparent",
};

const ACCESS_ROW_ICONS: Record<AccessLinkRowId, LucideIcon> = {
  private: Lock,
  guest: Globe,
  passwordless: Link2,
};

export function SchedulesCard() {
  const { t } = useTranslation();

  return (
    <article className={FEATURE_CARD_CLASSES}>
      <FeatureCardHeader
        icon={CalendarDays}
        tone="emerald"
        title={t("marketingFeatures.sixParts.schedules.title")}
        description={t("marketingFeatures.sixParts.schedules.description")}
      />

      <div
        role="img"
        aria-label={t("marketingFeatures.sixParts.schedules.chartLabel")}
        className="mt-6 flex flex-1 items-end justify-between gap-2"
      >
        {SCHEDULE_DAY_BARS.map((bar, index) => (
          <div
            key={`${bar.day}-${index}`}
            className="flex min-w-0 flex-1 flex-col items-center gap-2"
          >
            <div className="flex h-28 w-full items-end justify-center">
              <span
                aria-hidden="true"
                style={{ height: `${bar.height}%` }}
                className={cn(
                  "w-6 rounded-md",
                  SCHEDULE_TONE_CLASSES[bar.tone],
                )}
              />
            </div>

            <span className="text-xs font-medium leading-4 text-slate-600">
              {bar.day}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}

export function RecordingsCard() {
  const { t } = useTranslation();

  return (
    <article className={FEATURE_CARD_CLASSES}>
      <FeatureCardHeader
        icon={CloudUpload}
        tone="emerald"
        title={t("marketingFeatures.sixParts.recordings.title")}
        description={t("marketingFeatures.sixParts.recordings.description")}
      />

      <ul className="mt-6 space-y-4">
        {RECORDING_ROWS.map((row) => (
          <li key={row.id} className="flex items-center justify-between gap-3">
            <span className="truncate text-[13px] font-medium text-slate-800">
              {t(row.titleKey)}
            </span>

            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium leading-4",
                row.statusClass,
              )}
            >
              <span
                aria-hidden="true"
                className={cn("size-1.5 rounded-full", row.dotClass)}
              />
              {t(row.statusKey)}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <div
          role="progressbar"
          aria-label={t("marketingFeatures.sixParts.recordings.uploadLabel")}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={RECORDING_UPLOAD_PROGRESS}
          aria-valuetext={t(
            "marketingFeatures.sixParts.recordings.status.uploading",
          )}
          className="h-1.5 overflow-hidden rounded-full bg-slate-200"
        >
          <div
            style={{ width: `${RECORDING_UPLOAD_PROGRESS}%` }}
            className="h-full rounded-full bg-linear-to-r from-violet-500 via-blue-500 to-cyan-400"
          />
        </div>
      </div>
    </article>
  );
}

export function AccessLinksCard() {
  const { t } = useTranslation();

  return (
    <article className={FEATURE_CARD_CLASSES}>
      <FeatureCardHeader
        icon={Link2}
        title={t("marketingFeatures.sixParts.accessLinks.title")}
        description={t("marketingFeatures.sixParts.accessLinks.description")}
      />

      <ul className="mt-5 space-y-2">
        {ACCESS_LINK_ROWS.map((row) => {
          const Icon = ACCESS_ROW_ICONS[row.id];

          return (
            <li
              key={row.id}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-2.5"
            >
              <Icon
                aria-hidden="true"
                className={cn("size-4 shrink-0", row.iconClass)}
                strokeWidth={1.8}
              />

              <span className="min-w-0 flex-1 truncate text-[13px] font-medium leading-5 text-slate-800">
                {t(row.labelKey)}
              </span>

              <span className="shrink-0 text-xs leading-5 text-slate-500">
                {t(row.metaKey)}
              </span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
