import { Skeleton } from "@/components/ui/skeleton";

export function MessagesSkeleton() {
  return (
    <div
      aria-label="Loading messages"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="space-y-2.5">
        <Skeleton className="h-8 w-40 max-w-full" />
        <Skeleton className="h-4 w-56 max-w-full" />
      </div>

      <div className="flex h-[calc(100dvh-20rem)] min-h-[540px] flex-col overflow-hidden rounded-2xl border border-border bg-card lg:h-[calc(100dvh-15.5rem)] lg:max-h-[780px] lg:flex-row">
        <div className="w-full shrink-0 space-y-6 border-b border-border px-2 py-4 lg:w-[248px] lg:border-e lg:border-b-0">
          <div className="space-y-1">
            <Skeleton className="mx-2.5 mb-1.5 h-3 w-16" />
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="h-9 w-full rounded-lg" />
            ))}
          </div>

          <div className="space-y-1">
            <Skeleton className="mx-2.5 mb-1.5 h-3 w-24" />
            {Array.from({ length: 2 }, (_, index) => (
              <div
                key={index}
                className="flex min-h-9 items-center gap-2.5 px-2.5"
              >
                <Skeleton className="size-7 shrink-0 rounded-full" />
                <Skeleton className="h-4 w-28" />
              </div>
            ))}
          </div>
        </div>

        <div className="hidden min-h-0 flex-1 flex-col lg:flex">
          <div className="flex h-[52px] shrink-0 items-center border-b border-border px-5">
            <Skeleton className="h-4 w-24" />
          </div>

          <div className="flex-1 space-y-6 px-5 py-5">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="flex items-start gap-3">
                <Skeleton className="size-8 shrink-0 rounded-full" />

                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-10 w-full max-w-[26rem] rounded-2xl" />
                </div>
              </div>
            ))}

            <div className="flex justify-end">
              <Skeleton className="h-10 w-64 max-w-[70%] rounded-2xl" />
            </div>
          </div>

          <div className="shrink-0 border-t border-border px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <Skeleton className="h-10 flex-1 rounded-lg" />
              <Skeleton className="h-10 w-16 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
