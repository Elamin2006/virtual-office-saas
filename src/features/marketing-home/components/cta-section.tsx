"use client";

import Image from "next/image";
import Link from "next/link";

import logoMark from "@/assets/images/Mark.png";
import { Container } from "@/components/shared/container";
import { buttonVariants } from "@/components/ui/button";
import { MARKETING_PATHS } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";

const CTA_HEADING_ID = "marketing-cta-heading";

const PRIMARY_CTA_CLASS = "w-auto! min-w-[113px]";

const SECONDARY_CTA_CLASS = [
  "w-auto!",
  "min-w-[191px]",
  "px-6!",
  "border-[#a6b0d1]!",
  "text-[18px]!",
  "leading-7!",
  "font-normal!",
  "text-[var(--icon-inverse,#F2F2F3)]!",
  "hover:bg-white/10!",
].join(" ");

export function CtaSection() {
  const { t } = useTranslation();

  return (
    <section aria-labelledby={CTA_HEADING_ID} className="bg-white">
      <Container className="pb-16 sm:pb-24">
        <div className="relative isolate flex min-h-87 items-center overflow-hidden rounded-[32px] bg-[#0e1530] px-6 py-12 sm:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-s-82.5 top-32 -z-10 h-55 w-255 bg-[radial-gradient(closest-side,#4b348a,#4b348a00)]"
          />

          <div className="relative">
            <h2
              id={CTA_HEADING_ID}
              className="max-w-152 text-heading-32 font-semibold text-(--icon-inverse,#F2F2F3)"
            >
              {t("marketingHome.cta.title")}
            </h2>

            <p className="body-md-regular mt-3.5 text-[#4d5478]">
              {t("marketingHome.cta.description")}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={MARKETING_PATHS.register}
                className={buttonVariants({
                  variant: "primary",
                  size: "48",
                  className: PRIMARY_CTA_CLASS,
                })}
              >
                <span>{t("marketingHome.cta.primary")}</span>
              </Link>

              <Link
                href={MARKETING_PATHS.pricing}
                className={buttonVariants({
                  variant: "secondary",
                  size: "48",
                  className: SECONDARY_CTA_CLASS,
                })}
              >
                <span>{t("marketingHome.cta.secondary")}</span>
              </Link>
            </div>
          </div>

          <Image
            src={logoMark}
            alt=""
            aria-hidden="true"
            width={214}
            height={214}
            className="pointer-events-none absolute inset-e-15 top-1/2 hidden size-53.5 -translate-y-1/2 select-none object-contain drop-shadow-[0_0_20px_rgba(34,150,240,0.8)] lg:block"
          />
        </div>
      </Container>
    </section>
  );
}
