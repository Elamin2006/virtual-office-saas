"use client";

import Image from "next/image";

import productShot from "@/assets/images/Product shot.png";
import { Container } from "@/components/shared/container";
import { useTranslation } from "@/i18n/use-translation";

const STORY_HEADING_ID = "marketing-about-story-heading";

export function AboutStorySection() {
  const { t } = useTranslation();

  return (
    <section aria-labelledby={STORY_HEADING_ID} className="bg-white">
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="max-w-xl">
          <h2
            id={STORY_HEADING_ID}
            className="text-heading-24 font-bold tracking-tight text-slate-950 sm:text-heading-32"
          >
            {t("marketingAbout.story.title")}
          </h2>

          <p className="body-md-regular mt-5 text-slate-600">
            {t("marketingAbout.story.paragraphs.first")}
          </p>

          <p className="body-md-regular mt-4 text-slate-600">
            {t("marketingAbout.story.paragraphs.second")}
          </p>
        </div>

        <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-slate-950 sm:rounded-3xl">
          <Image
            src={productShot}
            alt={t("marketingAbout.story.imageAlt")}
            fill
            sizes="(min-width: 1024px) 46vw, (min-width: 640px) 88vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
