"use client";

import Link from "next/link";

import { MARKETING_FOOTER_GROUPS } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

import { Container } from "@/components/shared/container";
import { MarketingLogo } from "./marketing-logo";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function MarketingFooter() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)] lg:gap-12">
        <div>
          <MarketingLogo />

          <p className="body-sm-regular mt-4 max-w-xs text-slate-500">
            {t("marketingHome.footer.tagline")}
          </p>
        </div>

        {MARKETING_FOOTER_GROUPS.map((group) => {
          const headingId = `marketing-footer-${group.id}-heading`;

          return (
            <nav key={group.id} aria-labelledby={headingId}>
              <h2
                id={headingId}
                className="body-xs-medium font-semibold uppercase tracking-widest text-slate-900"
              >
                {t(group.titleKey)}
              </h2>

              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={`${group.id}-${link.href}-${link.labelKey}`}>
                    <Link
                      href={link.href}
                      className={cn(
                        "body-sm-regular rounded-sm text-slate-500 transition-colors hover:text-blue-600",
                        FOCUS_RING_CLASSES,
                      )}
                    >
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          );
        })}
      </Container>

      <div className="border-t border-slate-200">
        <Container className="py-5">
          <p className="body-xs-regular text-slate-500">
            {t("marketingHome.footer.rights")}
          </p>
        </Container>
      </div>
    </footer>
  );
}
