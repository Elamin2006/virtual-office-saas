"use client";

import { Check, LockKeyhole, ShieldCheck, Star, type LucideIcon } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/shared/container";
import {
  ABOUT_BELIEFS,
  type AboutBeliefId,
} from "@/features/marketing-about/data/marketing-about-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

const BELIEFS_HEADING_ID = "marketing-about-beliefs-heading";

const BELIEF_PANEL_ID = "marketing-about-belief-panel";

const BELIEF_OPTION_ID_PREFIX = "marketing-about-belief-option";

const BELIEF_ICONS: Record<AboutBeliefId, LucideIcon> = {
  honest: ShieldCheck,
  privacy: LockKeyhole,
  simplicity: Star,
};

const BELIEF_ICON_CLASSES: Record<AboutBeliefId, string> = {
  honest: "bg-blue-50 text-blue-600",
  privacy: "bg-violet-50 text-violet-600",
  simplicity: "bg-indigo-50 text-indigo-600",
};

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function AboutBeliefsSection() {
  const { t } = useTranslation();
  const [activeBeliefId, setActiveBeliefId] =
    useState<AboutBeliefId>("honest");

  const activeBelief =
    ABOUT_BELIEFS.find((belief) => belief.id === activeBeliefId) ??
    ABOUT_BELIEFS[0];

  return (
    <section aria-labelledby={BELIEFS_HEADING_ID} className="bg-slate-100/70">
      <Container className="py-16 sm:py-20 lg:py-22">
        <h2
          id={BELIEFS_HEADING_ID}
          className="text-center text-heading-24 font-bold tracking-tight text-slate-950 sm:text-heading-32"
        >
          {t("marketingAbout.beliefs.title")}
        </h2>

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.72fr_1fr] lg:gap-5">
          <div className="flex flex-col gap-3">
            {ABOUT_BELIEFS.map((belief) => {
              const Icon = BELIEF_ICONS[belief.id];
              const isActive = belief.id === activeBelief.id;
              const optionId = `${BELIEF_OPTION_ID_PREFIX}-${belief.id}`;

              return (
                <button
                  key={belief.id}
                  type="button"
                  id={optionId}
                  aria-pressed={isActive}
                  aria-controls={BELIEF_PANEL_ID}
                  onClick={() => setActiveBeliefId(belief.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border bg-white p-4 text-start transition-colors",
                    FOCUS_RING_CLASSES,
                    isActive
                      ? "border-blue-500 bg-blue-50/40 shadow-sm shadow-blue-600/5"
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-xl",
                      BELIEF_ICON_CLASSES[belief.id],
                    )}
                  >
                    <Icon className="size-4.5" strokeWidth={1.9} />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-5 text-slate-950">
                      {t(belief.titleKey)}
                    </span>

                    <span className="body-xs-regular mt-0.5 block text-slate-500">
                      {t(belief.subtitleKey)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <article
            id={BELIEF_PANEL_ID}
            role="region"
            aria-labelledby={`${BELIEF_OPTION_ID_PREFIX}-${activeBelief.id}`}
            className="rounded-2xl bg-linear-to-br from-slate-950 via-slate-950 to-slate-900 p-5 text-white shadow-sm shadow-slate-950/20 sm:p-7"
          >
            <p className="text-xs font-semibold leading-4 text-slate-400">
              {t(activeBelief.eyebrowKey)}
            </p>

            <h3 className="mt-3 text-body-lg-medium font-semibold text-balance text-white sm:text-heading-24">
              {t(activeBelief.headlineKey)}
            </h3>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5">
              <div className="grid gap-5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-6">
                <div>
                  <p className="text-xs font-semibold leading-4 text-white">
                    {t(activeBelief.panelTitleKey)}
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-300">
                    {t(activeBelief.panelDescriptionKey)}
                  </p>
                </div>

                {activeBelief.preview.kind === "metrics" ? (
                  <ul className="space-y-3">
                    {activeBelief.preview.metrics.map((metric) => (
                      <li key={metric.id}>
                        <p className="body-xs-regular font-medium text-slate-300">
                          {t(metric.labelKey)}
                        </p>

                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/15">
                          <div
                            className={cn(
                              "h-full rounded-full bg-linear-to-r from-blue-500 to-sky-400",
                              metric.barClassName,
                            )}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="space-y-2.5">
                    {activeBelief.preview.points.map((point) => (
                      <li key={point.id} className="flex items-start gap-2">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 size-3.5 shrink-0 text-sky-400"
                          strokeWidth={3}
                        />

                        <span className="text-xs leading-5 text-slate-200">
                          {t(point.textKey)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
