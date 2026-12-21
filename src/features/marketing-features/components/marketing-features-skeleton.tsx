"use client";

import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "@/i18n/use-translation";

const ROOM_TILE_IDS = ["tile-1", "tile-2", "tile-3", "tile-4"];

const SIDE_CARD_IDS = ["side-1", "side-2"];

const PREVIEW_CARD_IDS = ["preview-1", "preview-2", "preview-3"];

const COMPARISON_ROW_IDS = ["row-1", "row-2", "row-3", "row-4"];

export function MarketingFeaturesSkeleton() {
  const { t } = useTranslation();

  return (
    <div role="status" aria-busy="true" className="bg-white">
      <span className="sr-only">
        {t("marketingFeatures.loadingLabel")}
      </span>

      <div className="bg-slate-50">
        <Container className="py-12 sm:py-16 lg:py-18">
          <div className="mx-auto max-w-3xl text-center">
            <Skeleton className="mx-auto h-6 w-16 rounded-full bg-slate-200/80" />
            <Skeleton className="mx-auto mt-4 h-10 w-full max-w-2xl rounded-xl bg-slate-200/80" />
            <Skeleton className="mx-auto mt-2 h-10 w-3/4 max-w-xl rounded-xl bg-slate-200/80" />
            <Skeleton className="mx-auto mt-5 h-4 w-4/5 max-w-lg bg-slate-200/70" />
            <Skeleton className="mx-auto mt-2 h-4 w-3/5 max-w-md bg-slate-200/70" />
          </div>

          <Skeleton className="mx-auto mt-12 aspect-[16/10] w-full max-w-[1040px] rounded-3xl bg-slate-200/80" />
        </Container>
      </div>

      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-xl text-center">
          <Skeleton className="mx-auto h-8 w-2/3 rounded-xl bg-slate-200/80" />
          <Skeleton className="mx-auto mt-3 h-4 w-11/12 bg-slate-200/70" />
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <div className="rounded-3xl bg-slate-100/80 p-5 sm:p-7 lg:col-span-2">
            <Skeleton className="h-5 w-32 bg-slate-200/80" />
            <Skeleton className="mt-2.5 h-4 w-full max-w-md bg-slate-200/70" />
            <Skeleton className="mt-2 h-4 w-4/5 max-w-sm bg-slate-200/70" />

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {ROOM_TILE_IDS.map((id) => (
                <Skeleton
                  key={id}
                  className="h-28 w-full rounded-xl bg-white/80"
                />
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Skeleton className="h-4 w-16 rounded-full bg-slate-200/80" />
                <Skeleton className="h-4 w-48 bg-slate-200/70" />
              </div>
              <Skeleton className="h-8 w-36 rounded-lg bg-slate-200/80" />
            </div>
          </div>

          <div className="flex flex-col gap-5">
            {SIDE_CARD_IDS.map((id) => (
              <div
                key={id}
                className="flex-1 rounded-2xl border border-slate-200 bg-white p-5"
              >
                <Skeleton className="size-7 rounded-lg bg-slate-200/80" />
                <Skeleton className="mt-3 h-4 w-32 bg-slate-200/80" />
                <Skeleton className="mt-2 h-3 w-4/5 bg-slate-200/70" />

                <div className="mt-4 space-y-2.5">
                  <Skeleton className="h-3 w-full bg-slate-200/70" />
                  <Skeleton className="h-3 w-11/12 bg-slate-200/70" />
                  <Skeleton className="h-3 w-4/5 bg-slate-200/70" />
                </div>

                <Skeleton className="mt-4 h-16 w-full rounded-lg bg-slate-200/60" />
              </div>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-3 lg:col-span-3">
            {PREVIEW_CARD_IDS.map((id) => (
              <div
                key={id}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <Skeleton className="size-7 rounded-lg bg-slate-200/80" />
                <Skeleton className="mt-3 h-4 w-28 bg-slate-200/80" />
                <Skeleton className="mt-2 h-3 w-full bg-slate-200/70" />
                <Skeleton className="mt-2 h-3 w-3/4 bg-slate-200/70" />
                <Skeleton className="mt-5 h-20 w-full rounded-lg bg-slate-200/60" />
              </div>
            ))}
          </div>
        </div>
      </Container>

      <div className="bg-slate-100/80">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-xl text-center">
            <Skeleton className="mx-auto h-8 w-3/4 rounded-xl bg-slate-200/80" />
            <Skeleton className="mx-auto mt-3 h-4 w-11/12 bg-slate-200/70" />
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl bg-white p-5 sm:p-7">
              <Skeleton className="mx-auto h-5 w-48 bg-slate-200/80" />

              <div className="mt-6 space-y-5">
                {COMPARISON_ROW_IDS.map((id) => (
                  <div key={id} className="flex items-start gap-3">
                    <Skeleton className="size-7 shrink-0 rounded-lg bg-slate-200/80" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-32 bg-slate-200/80" />
                      <Skeleton className="mt-2 h-3 w-11/12 bg-slate-200/70" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-950 p-5 sm:p-7">
              <Skeleton className="mx-auto h-5 w-28 bg-white/10" />

              <div className="mt-6 space-y-5">
                {COMPARISON_ROW_IDS.map((id) => (
                  <div key={id} className="flex items-start gap-3">
                    <Skeleton className="size-5 shrink-0 rounded-full bg-white/15" />
                    <Skeleton className="h-3 w-full bg-white/10" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
