import { Skeleton } from "@/components/ui/skeleton";

export function AuditLogSkeleton() {
  return (
    <div
      aria-label="Loading audit log"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="space-y-2">
        <Skeleton className="h-9 w-48" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      <section className="rounded-[22px] border border-border bg-card p-5 sm:p-7 lg:p-8">
        <div className="relative space-y-7">
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[5px] w-px bg-border"
          />

          {Array.from({ length: 7 }, (_, index) => (
            <div key={index} className="relative pl-7">
              <Skeleton className="absolute top-1 left-0 size-3 rounded-full" />

              <Skeleton className="h-5 w-80 max-w-full" />

              <Skeleton className="mt-2 h-4 w-20" />

              {index === 0 || index === 6 ? (
                <>
                  <Skeleton className="mt-2 h-4 w-64 max-w-full" />

                  <div className="mt-2 flex gap-2">
                    <Skeleton className="h-5 w-14" />
                    <Skeleton className="h-5 w-16" />
                  </div>
                </>
              ) : null}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
