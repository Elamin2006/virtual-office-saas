import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const SKELETON_DAY_COUNT = 7;
const SKELETON_HOUR_COUNT = 13;

export function ScheduleSkeleton() {
  return (
    <div
      aria-label="Loading schedules"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2.5">
          <Skeleton className="h-8 w-56 max-w-full" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>

        <Skeleton className="h-11 w-36 shrink-0 rounded-lg" />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Skeleton className="h-12 w-72 max-w-full rounded-xl" />
        <Skeleton className="h-11 w-36 rounded-lg" />
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <div className="grid grid-cols-[64px_repeat(7,minmax(0,1fr))] gap-3">
          <div aria-hidden="true" />

          {Array.from({ length: SKELETON_DAY_COUNT }, (_, index) => (
            <Skeleton key={index} className="h-4 w-full" />
          ))}
        </div>

        <div className="mt-4 grid grid-cols-[64px_repeat(7,minmax(0,1fr))] gap-3">
          <div aria-hidden="true" className="space-y-4 pt-2">
            {Array.from({ length: SKELETON_HOUR_COUNT }, (_, index) => (
              <Skeleton key={index} className="h-2.5 w-8" />
            ))}
          </div>

          {Array.from({ length: SKELETON_DAY_COUNT }, (_, columnIndex) => (
            <div key={columnIndex} className="space-y-3 pt-2">
              {Array.from({ length: 4 }, (_, rowIndex) => (
                <Skeleton
                  key={rowIndex}
                  className={cn(
                    "w-full rounded-md",
                    rowIndex === 1 ? "h-24" : "h-14",
                  )}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
