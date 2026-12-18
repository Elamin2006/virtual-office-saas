import { Skeleton } from "@/components/ui/skeleton";

export function RecordingsSkeleton() {
  return (
    <div
      aria-label="Loading recordings"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="space-y-2.5">
        <Skeleton className="h-8 w-48 max-w-full" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-4">
            <Skeleton className="size-12 shrink-0 rounded-xl" />

            <div className="space-y-2">
              <Skeleton className="h-4 w-48 max-w-full" />
              <Skeleton className="h-4 w-72 max-w-full" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-10 w-32 rounded-lg" />
            <Skeleton className="h-10 w-28 rounded-lg" />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <Skeleton className="h-11 w-full rounded-lg" />

        <div className="mt-2">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b border-border py-4 last:border-b-0"
            >
              <Skeleton className="size-10 shrink-0 rounded-lg" />

              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-40 max-w-full" />
                <Skeleton className="h-3 w-14" />
              </div>

              <Skeleton className="hidden h-4 w-24 md:block" />
              <Skeleton className="hidden h-4 w-16 md:block" />
              <Skeleton className="hidden h-4 w-14 md:block" />

              <div className="hidden flex-col gap-2 sm:flex">
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-1.5 w-28 rounded-full" />
              </div>

              <Skeleton className="hidden h-10 w-32 shrink-0 rounded-lg lg:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
