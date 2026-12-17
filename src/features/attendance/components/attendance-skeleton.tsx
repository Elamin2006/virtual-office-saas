// src/features/attendance/components/attendance-skeleton.tsx
import { Skeleton } from "@/components/ui/skeleton";

export function AttendanceSkeleton() {
  return (
    <div
      aria-label="Loading today’s attendance"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2.5">
          <Skeleton className="h-8 w-64 max-w-full" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>

        <Skeleton className="h-10 w-32 shrink-0 rounded-lg" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="rounded-2xl bg-card px-4 py-5">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="mt-3 h-9 w-10" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap gap-2.5">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-10 w-28 rounded-lg" />
          ))}
        </div>

        <div className="mt-4 space-y-2">
          <Skeleton className="h-11 w-full rounded-xl" />

          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
