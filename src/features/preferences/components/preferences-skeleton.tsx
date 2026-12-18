import { Skeleton } from "@/components/ui/skeleton";

export function PreferencesSkeleton() {
  return (
    <div
      aria-label="Loading preferences"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2.5">
          <Skeleton className="h-8 w-48 max-w-full" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>

        <Skeleton className="h-9 w-32 shrink-0 rounded-lg" />
      </div>

      <div className="grid gap-5 xl:grid-cols-2 xl:items-start">
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <Skeleton className="h-5 w-40" />

          <div className="mt-4 grid gap-x-4 gap-y-4 sm:grid-cols-2">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="space-y-2">
                <Skeleton className="h-4 w-28 max-w-full" />
                <Skeleton className="h-11 w-full rounded-lg" />
              </div>
            ))}
          </div>

          <div className="mt-3 space-y-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="flex items-center justify-between gap-4 border-t border-border pt-3.5">
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-44 max-w-full" />
                  {index < 2 && <Skeleton className="h-3 w-56 max-w-full" />}
                </div>
                <Skeleton className="h-5 w-10 shrink-0 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <Skeleton className="h-5 w-48" />

          <div className="mt-3 space-y-3">
            {Array.from({ length: 5 }, (_, index) => (
              <div key={index} className="flex items-center justify-between gap-4 border-t border-border pt-3.5">
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-40 max-w-full" />
                  {index >= 2 && <Skeleton className="h-3 w-56 max-w-full" />}
                </div>
                <Skeleton className="h-5 w-10 shrink-0 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 sm:px-6 sm:py-5">
        <Skeleton className="h-5 w-28" />

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-72 max-w-full" />
            <Skeleton className="h-4 w-96 max-w-full" />
          </div>
          <Skeleton className="h-10 w-28 shrink-0 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
