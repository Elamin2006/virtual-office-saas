"use client";

import { CloudUpload, LockKeyhole } from "lucide-react";
import Image from "next/image";

import productShot from "@/assets/images/Product shot.png";
import { Container } from "@/components/shared/container";
import { MARKETING_PATHS } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";

import { MarketingLinkButton } from "./marketing-button";

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -inset-e-32 size-136 rounded-full
         bg-blue-100/70 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -inset-s-40 size-112 rounded-full
         bg-indigo-100/60 blur-3xl"
      />

      {/* Hero content */}
      <Container
        className="
          relative grid
          items-stretch
          gap-12
          py-14
          sm:py-20
          lg:grid-cols-[1.05fr_0.95fr]
          lg:gap-10
          lg:py-24
        "
      >
        {/* Left content */}
        <div className="flex w-full max-w-2xl flex-col justify-center">
          <h1 className="text-heading-40 font-bold tracking-tight text-slate-950 
          sm:text-heading-48 lg:text-heading-56">
            {t("marketingHome.hero.title")}
          </h1>

          <p className="body-lg-regular mt-6 max-w-xl text-slate-600">
            {t("marketingHome.hero.description")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MarketingLinkButton href={MARKETING_PATHS.register} size="lg">
              {t("marketingHome.hero.primaryCta")}
            </MarketingLinkButton>

            <MarketingLinkButton
              href={MARKETING_PATHS.demo}
              variant="secondary"
              size="lg"
            >
              {t("marketingHome.hero.secondaryCta")}
            </MarketingLinkButton>
          </div>
        </div>
        <div className="relative w-full min-w-0 lg:h-full">
          <div
            className="
              relative
              h-full
              min-h-80
              w-full
              overflow-hidden
              rounded-[22px]
              sm:min-h-100
              lg:min-h-0
            "
          >
            <Image
              src={productShot}
              alt={t("marketingHome.hero.imageAlt")}
              fill
              priority
              sizes="(min-width: 1024px) 46vw, (min-width: 640px) 80vw, 100vw"
              className="object-cover"
            />

            {/* Workspace badge */}
            <div className="absolute inset-s-3 top-3 flex items-center gap-2 rounded-xl 
            bg-white/95 px-2.5 py-2 shadow-lg shadow-slate-950/10 backdrop-blur sm:inset-s-5
            sm:top-5 sm:gap-2.5 sm:px-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg
               bg-blue-50 text-blue-600 sm:size-8">
                <LockKeyhole aria-hidden="true" className="size-4" />
              </span>

              <span className="min-w-0">
                <span className="block text-xs font-semibold leading-4 text-slate-950">
                  {t("marketingHome.hero.workspaceBadgeTitle")}
                </span>

                <span className="block text-xs leading-4 text-slate-500">
                  {t("marketingHome.hero.workspaceBadgeSubtitle")}
                </span>
              </span>
            </div>

            {/* Recording badge */}
            <div className="absolute bottom-3 inset-e-3 flex items-center gap-2 rounded-xl
             bg-white/95 px-2.5 py-2 shadow-lg shadow-slate-950/10 backdrop-blur sm:bottom-5
             sm:inset-e-5 sm:gap-2.5 sm:px-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg
               bg-emerald-50 text-emerald-600 sm:size-8">
                <CloudUpload aria-hidden="true" className="size-4" />
              </span>

              <span className="min-w-0">
                <span className="block text-xs font-semibold leading-4 text-slate-950">
                  {t("marketingHome.hero.recordingBadgeTitle")}
                </span>

                <span className="block text-xs leading-4 text-slate-500">
                  {t("marketingHome.hero.recordingBadgeSubtitle")}
                </span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
