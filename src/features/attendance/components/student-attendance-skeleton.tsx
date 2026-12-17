// src/features/attendance/components/student-attendance-skeleton.tsx
import { Skeleton } from "@/components/ui/skeleton";

export function StudentAttendanceSkeleton() {
  return (
    <div
      aria-label="Loading students’ attendance"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2.5">
          <Skeleton className="h-8 w-72 max-w-full" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>

        <Skeleton className="h-10 w-32 shrink-0 rounded-lg" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="rounded-xl border border-border bg-card px-5 py-4"
          >
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-2 h-7 w-20" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <Skeleton className="h-11 w-full rounded-lg" />

        <div className="mt-2 space-y-1">
          {Array.from({ length: 8 }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b border-border py-4 last:border-b-0"
            >
              <Skeleton className="size-9 shrink-0 rounded-full" />
              <Skeleton className="h-4 w-28" />
              <Skeleton className="ml-auto h-4 w-32" />
              <Skeleton className="h-9 w-34 shrink-0 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
