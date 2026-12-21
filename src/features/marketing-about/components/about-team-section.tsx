"use client";

import { Container } from "@/components/shared/container";
import {
  ABOUT_TEAM_MEMBERS,
  type AboutTeamPresenceTone,
} from "@/features/marketing-about/data/marketing-about-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

const TEAM_HEADING_ID = "marketing-about-team-heading";

const PRESENCE_DOT_CLASSES: Record<AboutTeamPresenceTone, string> = {
  available: "bg-emerald-400",
  focus: "bg-rose-500",
  call: "bg-orange-400",
};

export function AboutTeamSection() {
  const { t } = useTranslation();

  return (
    <section aria-labelledby={TEAM_HEADING_ID} className="bg-white">
      <Container className="py-16 sm:py-20 lg:py-24">
        <h2
          id={TEAM_HEADING_ID}
          className="text-center text-heading-24 font-bold tracking-tight text-slate-950 sm:text-heading-32"
        >
          {t("marketingAbout.team.title")}
        </h2>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {ABOUT_TEAM_MEMBERS.map((member) => (
            <li
              key={member.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-950/[0.03]"
            >
              <div className="relative flex aspect-7/5 items-center justify-center bg-linear-to-br from-indigo-500 via-blue-500 to-cyan-400">
                <span
                  aria-hidden="true"
                  className="text-heading-40 font-bold tracking-tight text-white sm:text-heading-48"
                >
                  {member.initials}
                </span>

                <span className="body-xs-regular absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/70 px-2.5 py-1 font-medium text-white backdrop-blur">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      PRESENCE_DOT_CLASSES[member.presenceTone],
                    )}
                  />

                  {t(member.statusKey)}
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <h3 className="text-body-md-medium font-semibold text-slate-950">
                  {t(member.nameKey)}
                </h3>

                <p className="mt-1 text-xs font-medium leading-4 text-blue-600">
                  {t(member.roleKey)}
                </p>

                <p className="body-xs-regular mt-3 text-slate-500">
                  {t(member.descriptionKey)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
