"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

import { MARKETING_FAQ_ITEMS } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";

import { Container } from "@/components/shared/container";

const FAQ_HEADING_ID = "marketing-faq-heading";

export function FaqSection() {
  const { t } = useTranslation();

  const [openId, setOpenId] = useState<string | null>(
    MARKETING_FAQ_ITEMS[0]?.id ?? null,
  );

  return (
    <section
      id="faq"
      aria-labelledby={FAQ_HEADING_ID}
      className="scroll-mt-20 bg-white"
    >
      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl">
          {/* Section Heading */}
          <h2
            id={FAQ_HEADING_ID}
            className="mb-10 text-center text-3xl font-bold leading-tight text-slate-950 sm:mb-12"
          >
            {t("marketingHome.faq.title")}
          </h2>

          {/* FAQ Accordion */}
          <div className="flex flex-col gap-3">
            {MARKETING_FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const triggerId = `marketing-faq-trigger-${item.id}`;
              const panelId = `marketing-faq-panel-${item.id}`;

              const Icon = isOpen ? Minus : Plus;

              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-slate-100/80 px-6 py-5"
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 text-start text-base font-medium leading-6 text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                    >
                      <span>{t(item.questionKey)}</span>

                      <Icon
                        aria-hidden="true"
                        className="size-4 shrink-0 text-slate-500"
                        strokeWidth={2.5}
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pt-3 pe-8"
                    >
                      <p className="body-sm-regular text-slate-500">
                        {t(item.answerKey)}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
