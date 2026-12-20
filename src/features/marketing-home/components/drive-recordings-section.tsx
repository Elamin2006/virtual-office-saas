"use client";

import { Check, Video } from "lucide-react";

import { MARKETING_DRIVE_POINTS } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

import { Container } from "@/components/shared/container";

const DRIVE_HEADING_ID = "marketing-drive-heading";

const SESSION_ROWS = [
  {
    titleKey: "marketingHome.drive.card.founder.title",
    metaKey: "marketingHome.drive.card.founder.meta",
    statusKey: "marketingHome.drive.card.uploaded",
    statusClass: "text-emerald-700",
    dotClass: "bg-emerald-600",
    progress: null,
  },
  {
    titleKey: "marketingHome.drive.card.design.title",
    metaKey: "marketingHome.drive.card.design.meta",
    statusKey: "marketingHome.drive.card.uploading",
    statusClass: "text-blue-700",
    dotClass: "bg-blue-700",
    progress: 62,
  },
  {
    titleKey: "marketingHome.drive.card.officeHours.title",
    metaKey: "marketingHome.drive.card.officeHours.meta",
    statusKey: "marketingHome.drive.card.retrying",
    statusClass: "text-amber-700",
    dotClass: "bg-amber-600",
    progress: 21,
  },
] as const;

export function DriveRecordingsSection() {
  const { t } = useTranslation();

  return (
    <section
      id="drive"
      aria-labelledby={DRIVE_HEADING_ID}
      className="scroll-mt-20 bg-[#f4f4f4]"
    >
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {/* Recording Preview */}
        <div className="rounded-[28px] bg-linear-to-br from-[#d8f3fa] via-[#e7f6fc] to-[#f0f8ff] p-4 sm:p-6 lg:p-5">
          <div className="rounded-[20px] border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
            <ul className="space-y-2.5">
              {SESSION_ROWS.map((row) => (
                <li
                  key={row.titleKey}
                  className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200/90 bg-[#f3f3f3] px-3.5 py-3.5 sm:gap-4 sm:px-4"
                >
                  {/* Recording Icon */}
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#e1f5fa] text-[#167d96]">
                    <Video
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.8}
                    />
                  </span>

                  {/* Recording Information */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#202124]">
                      {t(row.titleKey)}
                    </p>

                    <p className="body-xs-regular mt-1 text-slate-500 sm:body-sm-regular">
                      {t(row.metaKey)}
                    </p>

                    {row.progress !== null && (
                      <div
                        role="progressbar"
                        aria-label={t(row.statusKey)}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={row.progress}
                        className="mt-2 h-1.5 max-w-65 overflow-hidden rounded-full bg-slate-200"
                      >
                        <div
                          className="h-full rounded-full bg-linear-to-r from-[#6545dc] to-[#087fa7]"
                          style={{ width: `${row.progress}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Upload Status */}
                  <div
                    className={cn(
                      "flex shrink-0 items-center gap-1.5 text-xs font-medium sm:text-sm",
                      row.statusClass,
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn("size-1.5 rounded-full", row.dotClass)}
                    />

                    <span>{t(row.statusKey)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Feature Description */}
        <div className="max-w-xl">
          <h2
            id={DRIVE_HEADING_ID}
            className="text-heading-32 font-bold tracking-tight text-[#202124] sm:text-heading-40"
          >
            {t("marketingHome.drive.title")}
          </h2>

          <p className="body-md-regular mt-4 text-[#62677c] sm:body-lg-regular">
            {t("marketingHome.drive.description")}
          </p>

          <ul className="mt-6 space-y-3">
            {MARKETING_DRIVE_POINTS.map((pointKey) => (
              <li key={pointKey} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-4.75 shrink-0 items-center justify-center rounded-md bg-[#3659c9] text-white">
                  <Check
                    aria-hidden="true"
                    strokeWidth={3}
                    className="size-3.5"
                  />
                </span>

                <span className="body-sm-regular text-[#30313a]">
                  {t(pointKey)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
