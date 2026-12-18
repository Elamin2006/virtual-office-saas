import { Skeleton } from "@/components/ui/skeleton";

export function MembersSkeleton() {
  return (
    <div
      aria-label="Loading members"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2.5">
          <Skeleton className="h-8 w-40 max-w-full" />
          <Skeleton className="h-4 w-52 max-w-full" />
        </div>

        <Skeleton className="h-10 w-36 shrink-0 rounded-lg" />
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <Skeleton className="h-11 w-[360px] max-w-full rounded-xl" />
          <Skeleton className="h-10 w-32 rounded-lg" />
        </div>

        <div className="mt-4 overflow-hidden">
          <Skeleton className="h-10 w-full min-w-[960px] rounded-lg" />

          {Array.from({ length: 8 }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b border-border px-4 py-4 last:border-b-0"
            >
              <Skeleton className="size-8 shrink-0 rounded-full" />

              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-32 max-w-full" />
                <Skeleton className="h-3 w-16" />
              </div>

              <Skeleton className="hidden h-4 w-28 md:block" />
              <Skeleton className="hidden h-10 w-32 shrink-0 rounded-lg sm:block" />
              <Skeleton className="hidden h-4 w-16 lg:block" />

              <div className="hidden items-center gap-2 lg:flex">
                <Skeleton className="size-1.5 shrink-0 rounded-full" />
                <Skeleton className="h-4 w-14" />
              </div>

              <Skeleton className="hidden h-6 w-20 shrink-0 rounded-full lg:block" />
              <Skeleton className="hidden h-10 w-36 shrink-0 rounded-lg sm:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
