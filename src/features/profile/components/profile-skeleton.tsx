import { Skeleton } from "@/components/ui/skeleton";

export function ProfileSkeleton() {
  return (
    <div
      aria-label="Loading profile and organization"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="space-y-2.5">
        <Skeleton className="h-3.5 w-36" />
        <Skeleton className="h-8 w-64 max-w-full" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>

      <div className="grid gap-5 xl:grid-cols-2 xl:items-start">
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="mt-2 h-4 w-52 max-w-full" />

          <div className="mt-5 flex items-center gap-4">
            <Skeleton className="size-16 shrink-0 rounded-full" />
            <div className="space-y-2.5">
              <Skeleton className="h-6 w-40 max-w-full" />
              <Skeleton className="h-5 w-28 rounded-full" />
            </div>
          </div>

          <div className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="space-y-2">
                <Skeleton className="h-3.5 w-16" />
                <Skeleton className="h-4 w-36 max-w-full" />
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-border p-4">
            <Skeleton className="h-3.5 w-32" />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {Array.from({ length: 2 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <Skeleton className="h-3 w-32" />
                  <Skeleton className="h-4 w-20" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="mt-2 h-4 w-64 max-w-full" />

          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-6 w-44 max-w-full" />
              <Skeleton className="h-3.5 w-28" />
            </div>
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>

          <div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="space-y-2">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-4 w-32 max-w-full" />
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-3 border-t border-border pt-5">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="flex items-center justify-between gap-4">
                <Skeleton className="h-4 w-40 max-w-full" />
                <Skeleton className="h-5 w-20 shrink-0 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="mt-2 h-4 w-64 max-w-full" />
          <div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="space-y-2">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-5 w-24 rounded-full" />
              </div>
            ))}
          </div>
          <div className="mt-5 border-t border-border pt-5">
            <Skeleton className="h-3.5 w-36" />
            <div className="mt-3 flex flex-wrap gap-2">
              {Array.from({ length: 6 }, (_, index) => (
                <Skeleton key={index} className="h-7 w-28 rounded-lg" />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-5 w-44" />
              <Skeleton className="h-4 w-72 max-w-full" />
            </div>
            <Skeleton className="h-5 w-24 shrink-0 rounded-full" />
          </div>

          <div className="mt-5 space-y-3">
            {Array.from({ length: 2 }, (_, index) => (
              <div
                key={index}
                className="rounded-xl border border-border p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <Skeleton className="h-5 w-40 max-w-full" />
                  <div className="flex gap-2">
                    <Skeleton className="h-5 w-16 rounded-full" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                </div>
                <Skeleton className="mt-3 h-3.5 w-56 max-w-full" />
                <Skeleton className="mt-4 h-3.5 w-44 max-w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
