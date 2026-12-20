"use client";

import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "@/i18n/use-translation";

const STAT_PLACEHOLDER_IDS = ["stat-1", "stat-2", "stat-3", "stat-4"];

const BELIEF_PLACEHOLDER_IDS = ["belief-1", "belief-2", "belief-3"];

const TEAM_PLACEHOLDER_IDS = ["member-1", "member-2", "member-3", "member-4"];

export function MarketingAboutSkeleton() {
  const { t } = useTranslation();

  return (
    <div role="status" aria-busy="true" className="bg-white">
      <span className="sr-only">{t("marketingAbout.loadingLabel")}</span>

      <div className="bg-linear-to-b from-white via-slate-50/80 to-indigo-50/60">
        <Container className="py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <Skeleton className="mx-auto h-6 w-24 rounded-full bg-slate-200/80" />
            <Skeleton className="mx-auto mt-5 h-10 w-full rounded-xl bg-slate-200/80 sm:h-12" />
            <Skeleton className="mx-auto mt-3 h-10 w-4/5 rounded-xl bg-slate-200/80 sm:h-12" />
            <Skeleton className="mx-auto mt-5 h-5 w-11/12 max-w-xl bg-slate-200/70" />
            <Skeleton className="mx-auto mt-2 h-5 w-3/4 max-w-lg bg-slate-200/70" />
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
            {STAT_PLACEHOLDER_IDS.map((id) => (
              <div
                key={id}
                className="rounded-2xl border border-slate-200/80 bg-white px-4 py-6 text-center sm:py-7"
              >
                <Skeleton className="mx-auto h-9 w-28 rounded-lg bg-slate-200/80 sm:h-10" />
                <Skeleton className="mx-auto mt-3 h-4 w-32 bg-slate-200/70" />
              </div>
            ))}
          </div>
        </Container>
      </div>

      <div className="bg-white">
        <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="max-w-xl">
            <Skeleton className="h-8 w-40 rounded-lg bg-slate-200/80 sm:h-9" />
            <Skeleton className="mt-5 h-4 w-full bg-slate-200/70" />
            <Skeleton className="mt-2.5 h-4 w-11/12 bg-slate-200/70" />
            <Skeleton className="mt-2.5 h-4 w-4/5 bg-slate-200/70" />
            <Skeleton className="mt-4 h-4 w-full bg-slate-200/70" />
            <Skeleton className="mt-2.5 h-4 w-5/6 bg-slate-200/70" />
          </div>

          <Skeleton className="aspect-4/3 w-full rounded-2xl bg-slate-200/80 sm:rounded-3xl" />
        </Container>
      </div>

      <div className="bg-slate-100/70">
        <Container className="py-16 sm:py-20 lg:py-22">
          <Skeleton className="mx-auto h-8 w-52 rounded-lg bg-slate-200/80 sm:h-9" />

          <div className="mt-10 grid gap-4 lg:grid-cols-[0.72fr_1fr] lg:gap-5">
            <div className="flex flex-col gap-3">
              {BELIEF_PLACEHOLDER_IDS.map((id) => (
                <div
                  key={id}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <Skeleton className="size-9 shrink-0 rounded-xl bg-slate-200/80" />
                  <div className="min-w-0 flex-1">
                    <Skeleton className="h-4 w-32 bg-slate-200/80" />
                    <Skeleton className="mt-2 h-3 w-44 bg-slate-200/70" />
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-slate-900 p-5 sm:p-7">
              <Skeleton className="h-3 w-28 bg-white/10" />
              <Skeleton className="mt-4 h-6 w-full rounded-lg bg-white/10" />
              <Skeleton className="mt-2 h-6 w-3/4 rounded-lg bg-white/10" />

              <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5">
                <div className="grid gap-5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-6">
                  <div>
                    <Skeleton className="h-3 w-24 bg-white/10" />
                    <Skeleton className="mt-3 h-3 w-full bg-white/10" />
                    <Skeleton className="mt-2 h-3 w-11/12 bg-white/10" />
                    <Skeleton className="mt-2 h-3 w-3/4 bg-white/10" />
                  </div>

                  <div className="space-y-4">
                    {BELIEF_PLACEHOLDER_IDS.map((id) => (
                      <div key={id}>
                        <Skeleton className="h-3 w-20 bg-white/10" />
                        <Skeleton className="mt-2 h-1.5 w-full rounded-full bg-white/10" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <div className="bg-white">
        <Container className="py-16 sm:py-20 lg:py-24">
          <Skeleton className="mx-auto h-8 w-40 rounded-lg bg-slate-200/80 sm:h-9" />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {TEAM_PLACEHOLDER_IDS.map((id) => (
              <div
                key={id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <Skeleton className="aspect-7/5 w-full rounded-none bg-slate-200/80" />

                <div className="p-4 sm:p-5">
                  <Skeleton className="h-4 w-32 bg-slate-200/80" />
                  <Skeleton className="mt-2 h-3 w-24 bg-slate-200/70" />
                  <Skeleton className="mt-4 h-3 w-full bg-slate-200/70" />
                  <Skeleton className="mt-2 h-3 w-4/5 bg-slate-200/70" />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}
