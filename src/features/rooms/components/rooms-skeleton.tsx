import { Skeleton } from "@/components/ui/skeleton";

export function RoomsSkeleton() {
  return (
    <div
      aria-label="Loading rooms"
      aria-busy="true"
      className="flex w-full flex-col gap-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2.5">
          <Skeleton className="h-8 w-32 max-w-full" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>

        <Skeleton className="h-11 w-32 shrink-0 rounded-lg" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-border bg-card"
          >
            <Skeleton className="h-32 w-full rounded-none" />

            <div className="space-y-3 px-4 pt-5 pb-5">
              <Skeleton className="h-5 w-28 max-w-full" />

              <div className="flex items-center gap-2.5">
                <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
                <Skeleton className="h-4 w-14 shrink-0" />

                <div className="flex items-center -space-x-2">
                  {Array.from({ length: 3 }, (_, avatarIndex) => (
                    <Skeleton
                      key={avatarIndex}
                      className="size-6 shrink-0 rounded-full ring-2 ring-card"
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Skeleton className="h-10 w-24 rounded-lg" />
                <Skeleton className="h-10 w-28 rounded-lg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
