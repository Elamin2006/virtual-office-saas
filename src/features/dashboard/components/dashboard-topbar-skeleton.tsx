import { Skeleton } from "@/components/ui/skeleton";

export function DashboardTopbarSkeleton() {
  return (
    <div aria-hidden="true" className="border-b border-border bg-card">
      <div className="flex flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8 lg:py-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-3 w-40" />
          </div>

          <div className="flex items-center gap-2.5 xl:hidden">
            <Skeleton className="size-10 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 xl:gap-3">
          <Skeleton className="h-11 w-full rounded-lg sm:w-64 xl:w-72" />
          <Skeleton className="h-11 w-32 rounded-lg" />
          <Skeleton className="size-11 rounded-lg" />

          <div className="hidden items-center gap-2.5 xl:flex">
            <Skeleton className="size-10 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
