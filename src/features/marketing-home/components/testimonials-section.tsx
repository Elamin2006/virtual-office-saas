"use client";

import { MARKETING_TESTIMONIALS } from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

import { Container } from "@/components/shared/container";
import { MarketingSectionHeading } from "./marketing-section-heading";

const TESTIMONIALS_HEADING_ID = "marketing-testimonials-heading";

const TESTIMONIAL_AVATAR_CLASSES: Record<string, string> = {
  mona: "bg-violet-500",
  omar: "bg-blue-800",
  laila: "bg-amber-800",
};

export function TestimonialsSection() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby={TESTIMONIALS_HEADING_ID}
      className="overflow-hidden bg-[#f3f3f3]"
    >
      <Container className="py-16 sm:py-20">
        <MarketingSectionHeading
          headingId={TESTIMONIALS_HEADING_ID}
          title={t("marketingHome.testimonials.title")}
          description={t("marketingHome.testimonials.description")}
          align="center"
        />

        <ul className="mt-14 grid items-stretch gap-6 md:grid-cols-3 md:gap-5">
          {MARKETING_TESTIMONIALS.map((testimonial) => (
            <li
              key={testimonial.id}
              className={cn(
                "relative flex min-w-0",
                testimonial.featured ? "z-20 md:-translate-y-1" : "z-10",
              )}
            >
              {/* Decorative gradient outline */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute rounded-[28px] border-[12px] border-transparent",
                  "[background:linear-gradient(#f3f3f3,#f3f3f3)_padding-box,linear-gradient(135deg,#7965ff_0%,#328fe5_100%)_border-box]",
                  testimonial.id === "mona" &&
                    "-bottom-3 -left-4 -right-3 top-7",
                  testimonial.id === "omar" && "-inset-3",
                  testimonial.id === "laila" &&
                    "-bottom-3 -left-3 -right-4 top-7",
                )}
              />

              <figure
                className={cn(
                  "relative z-10 flex min-h-[284px] w-full flex-col rounded-[22px] bg-white p-6 shadow-sm sm:p-7",
                  testimonial.featured && "shadow-md",
                )}
              >
                {/* Quote mark */}
                <span
                  aria-hidden="true"
                  className="block h-12 shrink-0 text-[64px] font-bold leading-[0.9] text-violet-600"
                >
                  ”
                </span>

                {/* Testimonial */}
                <blockquote className="mt-5 flex-1 text-[16px] font-normal leading-[1.45] text-slate-900">
                  <p>{t(testimonial.quoteKey)}</p>
                </blockquote>

                {/* Author */}
                <figcaption className="mt-7 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white",
                      TESTIMONIAL_AVATAR_CLASSES[testimonial.id] ??
                        testimonial.avatarClass,
                    )}
                  >
                    {testimonial.initials}
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[17px] font-medium leading-6 text-slate-900">
                      {t(testimonial.nameKey)}
                    </span>

                    <span className="mt-0.5 block text-xs leading-5 text-slate-500">
                      {t(testimonial.roleKey)}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
