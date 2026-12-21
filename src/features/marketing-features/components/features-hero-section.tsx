"use client";

import Image from "next/image";

import productShot from "@/assets/images/Product shot.png";
import { Container } from "@/components/shared/container";
import { useTranslation } from "@/i18n/use-translation";

export function FeaturesHeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-white via-slate-50/70 to-sky-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -inset-e-24 size-120 rounded-full bg-blue-200/40 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -inset-s-32 size-96 rounded-full bg-indigo-100/60 blur-3xl"
      />

      <Container className="relative py-12 sm:py-16 lg:py-18">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full bg-indigo-100/80 px-4 py-1.5 text-xs font-semibold leading-4 text-indigo-700">
            {t("marketingFeatures.hero.eyebrow")}
          </span>

          <h1 className="mt-4 text-heading-32 font-bold tracking-tight text-balance text-slate-950 sm:text-heading-48 lg:text-heading-56">
            {t("marketingFeatures.hero.title")}
          </h1>

          <p className="body-md-regular mx-auto mt-4 max-w-xl text-slate-600">
            {t("marketingFeatures.hero.description")}
          </p>
        </div>

        <div
          className="relative mx-auto mt-12 aspect-20/15 w-full max-w-260 overflow-hidden 
        "
        >
          <Image
            src={productShot}
            alt={t("marketingFeatures.hero.imageAlt")}
            fill
            priority
            sizes="(min-width: 1120px) 1040px, (min-width: 768px) 88vw, 100vw"
            className="object-contain rounded-3x shadow-xl shadow-slate-950/10"
          />
        </div>
      </Container>
    </section>
  );
}
