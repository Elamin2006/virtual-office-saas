import { Skeleton } from "@/components/ui/skeleton";

export function LiveAttendanceSkeleton() {
  return (
    <div
      aria-label="Loading attendance records"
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

      <Skeleton className="h-11 w-64 rounded-xl" />

      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <div className="space-y-2">
          <Skeleton className="h-11 w-full rounded-xl" />

          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
