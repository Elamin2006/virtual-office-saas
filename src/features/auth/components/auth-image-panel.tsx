"use client";

import Image from "next/image";

import artPanel from "@/assets/images/Art panel.png";
import logoMark from "@/assets/images/Mark.png";
import { useTranslation } from "@/i18n/use-translation";

export function AuthBrandPanel() {
  const { t } = useTranslation();

  return (
    <aside
      className="relative hidden overflow-hidden px-5 py-3 text-white sm:px-10
      md:flex md:flex-col lg:min-h-0 lg:pt-[clamp(1rem,4.33dvh,2.4375rem)]
      lg:pb-[clamp(1.5rem,9.45dvh,5.3125rem)]"
    >
      <div
        dir="ltr"
        className="relative z-10 flex items-center gap-3 self-start"
      >
        <Image
          src={logoMark}
          alt=""
          aria-hidden="true"
          width={32}
          height={32}
          className="size-8 shrink-0 object-contain"
        />

        <span className="text-heading-24 font-bold lowercase">
          {t("brand")}
        </span>
      </div>

      <div className="absolute inset-0">
        <Image
          src={artPanel}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="(min-width: 768px) 45vw, 0px"
          className="object-cover"
        />
      </div>

      <figure className="relative z-10 mt-auto hidden px-2 lg:block">
        <blockquote className="max-w-135 text-heading-20 font-bold">
          {t("testimonialQuote")}
        </blockquote>

        <figcaption
          className="body-md-regular mt-[clamp(0.5rem,calc(5.33dvh-1.5rem),1.5rem)]
          text-gray-400"
        >
          {t("testimonialAuthor")}
        </figcaption>
      </figure>
    </aside>
  );
}
