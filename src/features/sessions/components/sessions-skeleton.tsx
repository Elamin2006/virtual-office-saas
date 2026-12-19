import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_ROW_COUNT = 6;

export function SessionsSkeleton() {
  return (
    <div
      aria-label="Loading sessions"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2.5">
          <Skeleton className="h-8 w-48 max-w-full" />
          <Skeleton className="h-4 w-136 max-w-full" />
        </div>

        <Skeleton className="h-12 w-72 max-w-full shrink-0 rounded-xl" />
      </div>

      <div className="rounded-3xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-col gap-3">
          {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 rounded-xl border border-border px-4 py-4 md:min-h-32.5 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex min-w-0 items-center gap-4 md:gap-0">
                <Skeleton className="h-4 w-14 shrink-0 md:mr-12" />

                <Skeleton className="min-h-10 w-1 shrink-0 self-stretch rounded-full" />

                <div className="space-y-2 md:ml-3">
                  <Skeleton className="h-4 w-32 max-w-full" />
                  <Skeleton className="h-4 w-48 max-w-full" />
                </div>

                <Skeleton className="ml-4 hidden h-4 w-28 lg:block" />
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <Skeleton className="h-6.5 w-24 rounded-full" />
                <Skeleton className="h-10 w-28 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
