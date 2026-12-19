import { Skeleton } from "@/components/ui/skeleton";

export function PlanBillingSkeleton() {
  return (
    <div
      aria-label="Loading plan and billing"
      aria-busy="true"
      className="flex w-full flex-col gap-6"
    >
      <div className="space-y-2">
        <Skeleton className="h-7 w-44" />
        <Skeleton className="h-4 w-56" />
      </div>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-2">
        <section className="space-y-5 rounded-2xl border border-border bg-card p-6">
          <Skeleton className="h-5 w-36" />

          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between gap-3">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-20" />
              </div>

              <Skeleton className="h-1.5 w-full rounded-full" />
            </div>
          ))}
        </section>

        <section className="space-y-4 rounded-2xl bg-muted p-6">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w-64 max-w-full" />

          <div className="flex flex-wrap gap-3 pt-3">
            <Skeleton className="h-10 w-44 rounded-lg" />
            <Skeleton className="h-10 w-32 rounded-lg" />
          </div>
        </section>
      </div>

      <section className="space-y-5 rounded-2xl border border-border bg-card p-6">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-10 w-full rounded-lg" />

        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-4 border-b border-border pb-4"
          >
            <Skeleton className="h-4 w-24" />
            <Skeleton className="hidden h-4 w-36 sm:block" />
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-8 w-16 rounded-lg" />
          </div>
        ))}
      </section>
    </div>
  );
}
