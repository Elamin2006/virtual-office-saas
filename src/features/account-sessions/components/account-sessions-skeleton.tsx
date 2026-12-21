import { Skeleton } from "@/components/ui/skeleton";

export function AccountSessionsSkeleton() {
  return (
    <div
      aria-label="Loading active sessions"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="space-y-2.5">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-9 w-56 max-w-full" />
        <Skeleton className="h-4 w-full max-w-xl" />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="space-y-3 rounded-2xl border border-border bg-card p-5"
          >
            <Skeleton className="h-3 w-24 max-w-full" />
            <Skeleton className="h-6 w-28 max-w-full" />
            <Skeleton className="h-3 w-40 max-w-full" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex items-center gap-3.5">
          <Skeleton className="size-11 shrink-0 rounded-xl" />

          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-5 w-44 max-w-full" />
          </div>

          <Skeleton className="h-6 w-24 shrink-0 rounded-full" />
        </div>

        <div className="mt-5 grid gap-x-6 gap-y-4 border-t border-border pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="h-3 w-20 max-w-full" />
              <Skeleton className="h-4 w-28 max-w-full" />
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <Skeleton className="h-5 w-44 max-w-full" />
            <Skeleton className="h-3.5 w-64 max-w-full" />
          </div>

          <Skeleton className="h-10 w-48 max-w-full shrink-0 rounded-lg" />
        </div>

        <div className="mt-5 space-y-3">
          {Array.from({ length: 2 }, (_, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 rounded-xl border border-border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3.5">
                <Skeleton className="size-10 shrink-0 rounded-lg" />

                <div className="space-y-2">
                  <Skeleton className="h-4 w-40 max-w-full" />
                  <Skeleton className="h-3 w-56 max-w-full" />
                </div>
              </div>

              <Skeleton className="h-10 w-full shrink-0 rounded-lg sm:w-24" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
