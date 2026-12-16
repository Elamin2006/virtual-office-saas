import { Skeleton } from "@/components/ui/skeleton";

export function DashboardSidebarSkeleton() {
  return (
    <div aria-hidden="true" className="contents">
      <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2.5">
          <Skeleton className="size-7 rounded-full" />
          <Skeleton className="h-5 w-16" />
        </div>

        <Skeleton className="size-10 rounded-lg" />
      </div>

      <aside className="hidden border-e border-border bg-card lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col">
        <div className="flex items-center gap-2.5 px-6 pt-7 pb-5">
          <Skeleton className="size-8 rounded-full" />
          <Skeleton className="h-6 w-20" />
        </div>

        <div className="mx-4 mb-4 flex items-center gap-3 rounded-xl border border-border px-3 py-2.5">
          <Skeleton className="size-9 shrink-0 rounded-full" />

          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-3 w-24" />
          </div>

          <Skeleton className="size-4 rounded" />
        </div>

        <div className="flex-1 space-y-5 px-3 pb-2">
          <div className="space-y-1">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="flex min-h-11 items-center gap-3 px-3 py-2.5"
              >
                <Skeleton className="size-5 shrink-0 rounded-md" />
                <Skeleton className="h-4 w-28" />
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <Skeleton className="mx-3 h-3.5 w-20" />

            <div className="space-y-1">
              {Array.from({ length: 3 }, (_, index) => (
                <div
                  key={index}
                  className="flex min-h-11 items-center gap-3 px-3 py-2.5"
                >
                  <Skeleton className="size-5 shrink-0 rounded-md" />
                  <Skeleton className="h-4 w-24" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto space-y-4 px-4 pt-4 pb-6">
          <div className="rounded-2xl border border-border p-4">
            <div className="flex items-center gap-2">
              <Skeleton className="size-2 rounded-full" />
              <Skeleton className="h-4 w-40 max-w-full" />
            </div>

            <Skeleton className="mt-2.5 h-3 w-full" />
            <Skeleton className="mt-1.5 h-3 w-4/5" />
          </div>

          <div className="flex items-center gap-3">
            <Skeleton className="size-9 shrink-0 rounded-full" />

            <div className="flex-1 space-y-2">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-3 w-14" />
            </div>

            <Skeleton className="size-5 rounded" />
          </div>
        </div>
      </aside>
    </div>
  );
}
