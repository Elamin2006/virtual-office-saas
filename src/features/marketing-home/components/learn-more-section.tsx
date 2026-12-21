"use client";

import {
  ArrowRight,
  CircleHelp,
  LayoutGrid,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import {
  MARKETING_LEARN_MORE_CARDS,
  type MarketingLearnMoreCardId,
} from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

import { Container } from "@/components/shared/container";
import { MarketingSectionHeading } from "./marketing-section-heading";

const LEARN_MORE_HEADING_ID = "marketing-learn-more-heading";

const CARD_ICONS: Record<MarketingLearnMoreCardId, LucideIcon> = {
  features: LayoutGrid,
  security: ShieldCheck,
  help: CircleHelp,
};

export function LearnMoreSection() {
  const { t } = useTranslation();

  return (
    <section
      id="help"
      aria-labelledby={LEARN_MORE_HEADING_ID}
      className="scroll-mt-20 bg-white"
    >
      <Container className="py-16 sm:py-24">
        <MarketingSectionHeading
          headingId={LEARN_MORE_HEADING_ID}
          title={t("marketingHome.learnMore.title")}
        />

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {MARKETING_LEARN_MORE_CARDS.map((card) => {
            const Icon = CARD_ICONS[card.id];

            return (
              <li key={card.id} className="flex">
                <article className="flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-xl",
                      card.iconClass,
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>

                  <h3 className="text-heading-20 mt-5 font-semibold text-slate-950">
                    {t(card.titleKey)}
                  </h3>

                  <p className="body-sm-regular mt-2 flex-1 text-slate-600">
                    {t(card.descriptionKey)}
                  </p>

                  <Link
                    href={card.href}
                    className={cn(
                      "mt-6 inline-flex w-fit items-center gap-1.5 rounded-sm text-sm font-semibold transition-colors",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
                      card.linkClass,
                    )}
                  >
                    {t(card.actionKey)}

                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 rtl:rotate-180"
                    />
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
