import { Skeleton } from "@/components/ui/skeleton";

export function ReportsSkeleton() {
  return (
    <div
      aria-label="Loading reports"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="space-y-2.5">
        <Skeleton className="h-8 w-36 max-w-full" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:gap-7">
        <Skeleton className="h-11 w-[410px] max-w-full rounded-xl" />
        <Skeleton className="h-10 w-36 shrink-0 rounded-lg" />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {Array.from({ length: 2 }, (_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
          >
            <Skeleton className="h-5 w-64 max-w-full" />
            <Skeleton className="mt-5 h-52 w-full rounded-lg" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="mt-4 h-10 w-full min-w-[900px] rounded-xl" />

        <div className="mt-1 overflow-hidden">
          {Array.from({ length: 10 }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b border-border px-4 py-3.5 last:border-b-0"
            >
              <Skeleton className="size-9 shrink-0 rounded-full" />

              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-32 max-w-full" />
                <Skeleton className="h-3 w-16" />
              </div>

              <Skeleton className="hidden h-4 w-16 md:block" />
              <Skeleton className="hidden h-4 w-16 lg:block" />
              <Skeleton className="hidden h-4 w-28 lg:block" />
              <Skeleton className="hidden h-4 w-24 xl:block" />
              <Skeleton className="hidden h-4 w-10 xl:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
