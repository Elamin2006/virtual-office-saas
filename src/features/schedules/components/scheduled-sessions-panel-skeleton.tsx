import { Skeleton } from "@/components/ui/skeleton";

export function ScheduledSessionsPanelSkeleton() {
  return (
    <section
      aria-label="Loading scheduled sessions"
      aria-busy="true"
      className="rounded-2xl border border-border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3">
        {Array.from({ length: 5 }, (_, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 rounded-xl border border-border px-4 py-4 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-center md:gap-5">
              <div className="space-y-2 md:w-44">
                <Skeleton className="h-4 w-28 max-w-full" />
                <Skeleton className="h-4 w-24 max-w-full" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-4 w-32 max-w-full" />
                <Skeleton className="h-4 w-24 max-w-full" />
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-10 w-24 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
