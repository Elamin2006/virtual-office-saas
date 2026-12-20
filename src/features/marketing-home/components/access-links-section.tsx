"use client";

import {
  Globe,
  Link2,
  LockKeyhole,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import {
  MARKETING_ACCESS_ROWS,
  MARKETING_PATHS,
  type MarketingAccessRowId,
} from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";

import { MarketingLinkButton } from "./marketing-button";

const ACCESS_HEADING_ID = "marketing-access-heading";

const ACCESS_ROW_STYLES: Record<MarketingAccessRowId, { icon: LucideIcon }> = {
  private: {
    icon: Link2,
  },
  guest: {
    icon: Globe,
  },
  invitation: {
    icon: UserRound,
  },
  passwordless: {
    icon: LockKeyhole,
  },
};

export function AccessLinksSection() {
  const { t } = useTranslation();

  return (
    <section
      id="access"
      aria-labelledby={ACCESS_HEADING_ID}
      className="scroll-mt-20 bg-white"
    >
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-24">
        {/* Text content */}
        <div className="max-w-xl">
          <h2
            id={ACCESS_HEADING_ID}
            className="text-heading-32 font-bold leading-tight tracking-tight text-slate-950"
          >
            {t("marketingHome.access.title")}
          </h2>

          <p className="body-md-regular mt-4 max-w-137.5 text-slate-500">
            {t("marketingHome.access.description")}
          </p>

          <div className="mt-4">
            <MarketingLinkButton
              href={MARKETING_PATHS.accessLinks}
              variant="secondary"
            >
              {t("marketingHome.access.cta")}
            </MarketingLinkButton>
          </div>
        </div>

        {/* Access links preview */}
        <div
          role="group"
          aria-label={t("marketingHome.access.title")}
          className="rounded-[30px] bg-gradient-to-br from-indigo-100/80 via-violet-100/70 to-fuchsia-100/70 p-5 sm:p-8"
        >
          {/* White preview surface */}
          <div className="rounded-[20px] border border-slate-200/70 bg-white p-4 shadow-sm sm:p-5">
            <ul className="space-y-2.5">
              {MARKETING_ACCESS_ROWS.map((row) => {
                const styles = ACCESS_ROW_STYLES[row.id];
                const Icon = styles.icon;

                return (
                  <li
                    key={row.id}
                    className="flex min-h-17.5 items-center gap-4 rounded-xl border border-slate-400/80 bg-slate-100/80 px-4 py-3 sm:px-5"
                  >
                    {/* Icon */}
                    <span className="flex size-7 shrink-0 items-center justify-center text-blue-800">
                      <Icon
                        aria-hidden="true"
                        className="size-5.5"
                        strokeWidth={1.7}
                      />
                    </span>

                    {/* Text */}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium leading-5 text-slate-900">
                        {t(row.titleKey)}
                      </p>

                      <p className="mt-1 text-xs leading-4.5 text-slate-500 sm:text-sm">
                        {t(row.metaKey)}
                      </p>
                    </div>

                    {/* Status */}
                    <span className="flex shrink-0 items-center gap-2 text-xs font-medium text-emerald-700">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-emerald-600"
                      />
                      {t(row.badgeKey)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
