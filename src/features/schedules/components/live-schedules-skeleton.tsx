import { Skeleton } from "@/components/ui/skeleton";

export function LiveSchedulesSkeleton() {
  return (
    <div
      aria-label="Loading schedules"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2.5">
          <Skeleton className="h-8 w-48 max-w-full" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>

        <Skeleton className="h-10 w-40 shrink-0 rounded-lg" />
      </div>

      <div className="flex flex-wrap gap-2.5">
        <Skeleton className="h-10 w-64 max-w-full rounded-lg" />
        <Skeleton className="h-10 w-36 rounded-lg" />
        <Skeleton className="h-10 w-36 rounded-lg" />
      </div>

      <div className="flex flex-col gap-4">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <Skeleton className="h-5 w-48 max-w-full" />
                <Skeleton className="h-4 w-36 max-w-full" />
              </div>

              <div className="flex gap-2">
                <Skeleton className="h-9 w-20 rounded-lg" />
                <Skeleton className="h-9 w-20 rounded-lg" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {Array.from({ length: 4 }, (_, statIndex) => (
                <Skeleton key={statIndex} className="h-16 rounded-xl" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
