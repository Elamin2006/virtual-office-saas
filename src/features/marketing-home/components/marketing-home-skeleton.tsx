"use client";

import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "@/i18n/use-translation";

const STEP_PLACEHOLDER_IDS = ["step-1", "step-2", "step-3", "step-4"];

const CARD_PLACEHOLDER_IDS = ["card-1", "card-2", "card-3"];

const FAQ_PLACEHOLDER_IDS = ["faq-1", "faq-2", "faq-3", "faq-4"];

const BADGE_PLACEHOLDER_IDS = [
  "badge-1",
  "badge-2",
  "badge-3",
  "badge-4",
  "badge-5",
];

export function MarketingHomeSkeleton() {
  const { t } = useTranslation();

  return (
    <div role="status" aria-busy="true" className="bg-white">
      <span className="sr-only">{t("marketingHome.loadingLabel")}</span>

      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <Skeleton className="h-12 w-full rounded-xl bg-slate-200/80 sm:h-14" />
            <Skeleton className="mt-3 h-12 w-4/5 rounded-xl bg-slate-200/80 sm:h-14" />

            <Skeleton className="mt-6 h-5 w-full bg-slate-200/70" />
            <Skeleton className="mt-2.5 h-5 w-11/12 bg-slate-200/70" />
            <Skeleton className="mt-2.5 h-5 w-2/3 bg-slate-200/70" />

            <div className="mt-8 flex gap-3">
              <Skeleton className="h-11 w-36 rounded-lg bg-slate-300/80" />
              <Skeleton className="h-11 w-40 rounded-lg bg-slate-200/80" />
            </div>
          </div>

          <Skeleton className="aspect-[4/3] w-full rounded-[28px] bg-slate-200/80" />
        </div>
      </Container>

      <div className="border-y border-slate-200 bg-slate-50">
        <Container className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-7 sm:gap-x-12 sm:py-8">
          {BADGE_PLACEHOLDER_IDS.map((id) => (
            <Skeleton key={id} className="h-5 w-28 bg-slate-200/80" />
          ))}
        </Container>
      </div>

      <div className="bg-slate-50">
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-2xl">
            <Skeleton className="mx-auto h-4 w-40 bg-slate-200/80" />
            <Skeleton className="mx-auto mt-4 h-10 w-full rounded-xl bg-slate-200/80" />
            <Skeleton className="mx-auto mt-2 h-10 w-3/4 rounded-xl bg-slate-200/80" />
            <Skeleton className="mx-auto mt-5 h-5 w-4/5 bg-slate-200/70" />
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {STEP_PLACEHOLDER_IDS.map((id) => (
              <div
                key={id}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <Skeleton className="size-9 rounded-lg bg-slate-200/80" />
                <Skeleton className="mt-5 h-6 w-28 bg-slate-200/80" />
                <Skeleton className="mt-3 h-4 w-full bg-slate-200/70" />
                <Skeleton className="mt-2 h-4 w-5/6 bg-slate-200/70" />
                <Skeleton className="mt-2 h-4 w-2/3 bg-slate-200/70" />
              </div>
            ))}
          </div>
        </Container>
      </div>

      <div className="bg-white">
        <Container className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <Skeleton className="h-10 w-full rounded-xl bg-slate-200/80" />
            <Skeleton className="mt-2 h-10 w-4/5 rounded-xl bg-slate-200/80" />
            <Skeleton className="mt-5 h-5 w-full bg-slate-200/70" />
            <Skeleton className="mt-2.5 h-5 w-3/4 bg-slate-200/70" />

            {STEP_PLACEHOLDER_IDS.map((id) => (
              <div key={id} className="mt-4 flex items-center gap-3">
                <Skeleton className="size-5 rounded-full bg-slate-200/80" />
                <Skeleton className="h-4 w-4/5 bg-slate-200/70" />
              </div>
            ))}
          </div>

          <Skeleton className="aspect-[4/3] w-full rounded-3xl bg-slate-200/70" />
        </Container>
      </div>

      <div className="border-y border-indigo-100/60 bg-indigo-50/50">
        <Container className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <Skeleton className="aspect-[4/3] w-full rounded-3xl bg-white/80" />

          <div>
            <Skeleton className="h-10 w-full rounded-xl bg-slate-200/80" />
            <Skeleton className="mt-2 h-10 w-3/4 rounded-xl bg-slate-200/80" />
            <Skeleton className="mt-5 h-5 w-full bg-slate-200/70" />
            <Skeleton className="mt-2.5 h-5 w-4/5 bg-slate-200/70" />

            {CARD_PLACEHOLDER_IDS.map((id) => (
              <div key={id} className="mt-4 flex items-center gap-3">
                <Skeleton className="size-5 rounded-full bg-slate-200/80" />
                <Skeleton className="h-4 w-3/4 bg-slate-200/70" />
              </div>
            ))}
          </div>
        </Container>
      </div>

      <div className="bg-white">
        <Container className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <Skeleton className="h-10 w-full rounded-xl bg-slate-200/80" />
            <Skeleton className="mt-2 h-10 w-3/5 rounded-xl bg-slate-200/80" />
            <Skeleton className="mt-5 h-5 w-full bg-slate-200/70" />
            <Skeleton className="mt-2.5 h-5 w-4/5 bg-slate-200/70" />
            <Skeleton className="mt-8 h-10 w-36 rounded-lg bg-slate-200/80" />
          </div>

          <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-5">
            {STEP_PLACEHOLDER_IDS.map((id) => (
              <Skeleton key={id} className="h-16 w-full rounded-2xl bg-white" />
            ))}
          </div>
        </Container>
      </div>

      <div className="bg-slate-950">
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <Skeleton className="mx-auto h-10 w-full rounded-xl bg-white/10" />
            <Skeleton className="mx-auto mt-2 h-10 w-3/4 rounded-xl bg-white/10" />
            <Skeleton className="mx-auto mt-5 h-5 w-4/5 bg-white/10" />
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {BADGE_PLACEHOLDER_IDS.map((id) => (
              <div
                key={id}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <Skeleton className="h-5 w-24 bg-white/10" />
                <Skeleton className="mt-3 h-4 w-full bg-white/10" />
                <Skeleton className="mt-2 h-4 w-5/6 bg-white/10" />
                <Skeleton className="mt-2 h-4 w-2/3 bg-white/10" />
              </div>
            ))}
          </div>
        </Container>
      </div>

      <div className="bg-slate-50">
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <Skeleton className="mx-auto h-10 w-full rounded-xl bg-slate-200/80" />
            <Skeleton className="mx-auto mt-2 h-10 w-2/3 rounded-xl bg-slate-200/80" />
            <Skeleton className="mx-auto mt-5 h-5 w-3/4 bg-slate-200/70" />
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {CARD_PLACEHOLDER_IDS.map((id) => (
              <div
                key={id}
                className="flex min-h-[420px] flex-col rounded-3xl border border-slate-200 bg-white p-6"
              >
                <Skeleton className="h-6 w-28 bg-slate-200/80" />
                <Skeleton className="mt-3 h-4 w-4/5 bg-slate-200/70" />
                <Skeleton className="mt-6 h-12 w-28 rounded-lg bg-slate-200/80" />

                <div className="mt-6 flex-1 space-y-3">
                  <Skeleton className="h-4 w-full bg-slate-200/70" />
                  <Skeleton className="h-4 w-5/6 bg-slate-200/70" />
                  <Skeleton className="h-4 w-4/5 bg-slate-200/70" />
                  <Skeleton className="h-4 w-3/4 bg-slate-200/70" />
                </div>

                <Skeleton className="mt-7 h-10 w-full rounded-lg bg-slate-200/80" />
              </div>
            ))}
          </div>
        </Container>
      </div>

      <div className="bg-white">
        <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Skeleton className="h-10 w-full rounded-xl bg-slate-200/80" />
            <Skeleton className="mt-2 h-10 w-2/3 rounded-xl bg-slate-200/80" />
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_PLACEHOLDER_IDS.map((id) => (
              <div
                key={id}
                className="flex items-center justify-between gap-4 py-5"
              >
                <Skeleton className="h-5 w-3/4 bg-slate-200/80" />
                <Skeleton className="size-5 shrink-0 rounded-md bg-slate-200/80" />
              </div>
            ))}
          </div>
        </Container>
      </div>

      <div className="bg-slate-50">
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <Skeleton className="mx-auto h-10 w-full rounded-xl bg-slate-200/80" />
            <Skeleton className="mx-auto mt-2 h-10 w-2/3 rounded-xl bg-slate-200/80" />
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {CARD_PLACEHOLDER_IDS.map((id) => (
              <div
                key={id}
                className="flex min-h-[260px] flex-col rounded-3xl border border-slate-200 bg-white p-6"
              >
                <Skeleton className="size-8 rounded-lg bg-slate-200/80" />
                <Skeleton className="mt-5 h-4 w-full bg-slate-200/70" />
                <Skeleton className="mt-2 h-4 w-11/12 bg-slate-200/70" />
                <Skeleton className="mt-2 h-4 w-2/3 bg-slate-200/70" />
                <div className="mt-6 flex flex-1 items-end gap-3 border-t border-slate-200 pt-5">
                  <Skeleton className="size-10 rounded-full bg-slate-200/80" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-28 bg-slate-200/80" />
                    <Skeleton className="mt-1.5 h-3 w-36 bg-slate-200/70" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <div className="bg-white">
        <Container className="pb-16 sm:pb-24">
          <div className="rounded-3xl bg-slate-950 px-6 py-14 sm:px-12 sm:py-20">
            <Skeleton className="mx-auto h-10 w-full max-w-2xl rounded-xl bg-white/10" />
            <Skeleton className="mx-auto mt-2 h-10 w-2/3 max-w-xl rounded-xl bg-white/10" />
            <Skeleton className="mx-auto mt-5 h-5 w-1/2 max-w-md bg-white/10" />

            <div className="mt-8 flex justify-center gap-3">
              <Skeleton className="h-11 w-36 rounded-lg bg-white/15" />
              <Skeleton className="h-11 w-36 rounded-lg bg-white/10" />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
