import {
  ClipboardList,
  Cloud,
  CircleCheck,
  LockKeyhole,
  Phone,
  Shield,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import type { TranslationKey } from "@/i18n/translations";
import {
  SECURITY_FEATURES,
  type SecurityIconName,
} from "@/features/marketing-security/data/security-content";

const SECURITY_ICONS: Record<SecurityIconName, LucideIcon> = {
  isolation: LockKeyhole,
  permissions: Shield,
  audit: ClipboardList,
  drive: Cloud,
  phone: Phone,
  retention: CircleCheck,
};

const ICON_TONES: Record<string, string> = {
  violet:
    "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300",
  blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300",
  green:
    "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300",
  orange:
    "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-300",
  red: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-300",
};

interface SecurityHeroSectionProps {
  t: (key: TranslationKey) => string;
}

export function SecurityHeroSection({ t }: SecurityHeroSectionProps) {
  return (
    <section
      className="bg-linear-to-br from-white via-violet-50/80 to-blue-100/90 py-12
     dark:from-slate-950 dark:via-violet-950/30 dark:to-blue-950/50 sm:py-16 lg:py-12"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex items-center rounded-full bg-violet-100 px-4 py-2
           text-xs font-semibold text-violet-700 dark:bg-violet-400/15 dark:text-violet-300"
          >
            {t("marketingSecurity.hero.eyebrow")}
          </span>

          <h1
            className="mt-5 text-3xl font-bold tracking-tight text-slate-950 dark:text-white 
          sm:text-4xl lg:text-5xl"
          >
            {t("marketingSecurity.hero.title")}
          </h1>

          <p
            className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600
           dark:text-slate-300 sm:text-base"
          >
            {t("marketingSecurity.hero.description")}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {SECURITY_FEATURES.map((feature) => {
            const Icon = SECURITY_ICONS[feature.icon];

            return (
              <article
                key={feature.id}
                className="flex min-h-44 flex-col rounded-3xl border border-white/70 bg-white
                 p-5 shadow-sm shadow-slate-900/2 transition-all duration-200 hover:-translate-y-1
                  hover:shadow-md dark:border-white/10 dark:bg-slate-900/90 sm:min-h-48 sm:p-6"
              >
                <div
                  className={`flex size-10 items-center justify-center rounded-xl 
                    ${ICON_TONES[feature.tone]}`}
                >
                  <Icon aria-hidden="true" className="size-5" />
                </div>

                <h2
                  className="mt-5 text-base font-bold tracking-tight text-slate-900
                 dark:text-white"
                >
                  {t(feature.titleKey)}
                </h2>

                <p
                  className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400 
                sm:text-sm"
                >
                  {t(feature.descriptionKey)}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
