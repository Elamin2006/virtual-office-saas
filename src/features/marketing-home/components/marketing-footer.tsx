"use client";

import Link from "next/link";

import { Container } from "@/components/shared/container";
import { MARKETING_FOOTER_GROUPS } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

import { MarketingLogo } from "./marketing-logo";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function MarketingFooter() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border bg-background text-foreground">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)] lg:gap-12">
        <div>
          <MarketingLogo />

          <p className="body-sm-regular mt-4 max-w-xs text-muted-foreground">
            {t("marketingHome.footer.tagline")}
          </p>
        </div>

        {MARKETING_FOOTER_GROUPS.map((group) => {
          const headingId = `marketing-footer-${group.id}-heading`;

          return (
            <nav key={group.id} aria-labelledby={headingId}>
              <h2
                id={headingId}
                className="body-xs-medium font-semibold uppercase tracking-widest text-foreground"
              >
                {t(group.titleKey)}
              </h2>

              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => {
                  const href =
                    link.labelKey === "marketingHome.footer.links.security"
                      ? "/security"
                      : link.href;

                  return (
                    <li key={`${group.id}-${link.href}-${link.labelKey}`}>
                      <Link
                        href={href}
                        className={cn(
                          "body-sm-regular rounded-sm text-muted-foreground transition-colors hover:text-primary",
                          FOCUS_RING_CLASSES,
                        )}
                      >
                        {t(link.labelKey)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          );
        })}
      </Container>

      <div className="border-t border-border">
        <Container className="py-5">
          <p className="body-xs-regular text-muted-foreground">
            {t("marketingHome.footer.rights")}
          </p>
        </Container>
      </div>
    </footer>
  );
}
