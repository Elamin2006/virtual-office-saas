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

      <aside className="hidden border-e border-border bg-card lg:flex lg:min-h-dvh lg:flex-col lg:self-start lg:[@media(min-height:1200px)]:sticky lg:[@media(min-height:1200px)]:top-0 lg:[@media(min-height:1200px)]:h-dvh">
        <div className="flex items-center gap-2.5 px-7 pt-7 pb-6">
          <Skeleton className="size-9 rounded-full" />
          <Skeleton className="h-6 w-20" />
        </div>

        <div className="mx-4 mb-3.5 flex items-center gap-2.5 rounded-xl border border-border px-3 py-2.5">
          <Skeleton className="size-9 shrink-0 rounded-full" />

          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-3 w-24" />
          </div>

          <Skeleton className="size-4 rounded" />
        </div>

        <div className="flex-1 space-y-3 px-4 pb-2">
          <div>
            <ul className="flex flex-col gap-3">
              {Array.from({ length: 3 }, (_, index) => (
                <li
                  key={index}
                  className="flex min-h-[42px] items-center gap-3 px-3"
                >
                  <Skeleton className="size-5 shrink-0 rounded-md" />
                  <Skeleton className="h-4 w-28" />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="px-3.5 pb-3">
              <Skeleton className="h-4 w-20" />
            </div>

            <ul className="flex flex-col gap-3">
              {Array.from({ length: 3 }, (_, index) => (
                <li
                  key={index}
                  className="flex min-h-[42px] items-center gap-3 px-3"
                >
                  <Skeleton className="size-5 shrink-0 rounded-md" />
                  <Skeleton className="h-4 w-24" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-auto space-y-5 pt-4 pb-7">
          <div className="mx-4 rounded-2xl border border-border p-4">
            <div className="flex items-center gap-2">
              <Skeleton className="size-2 rounded-full" />
              <Skeleton className="h-4 w-40 max-w-full" />
            </div>

            <Skeleton className="mt-2.5 h-3 w-full" />
            <Skeleton className="mt-1.5 h-3 w-4/5" />
          </div>

          <div className="mx-6 flex items-center gap-3">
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
