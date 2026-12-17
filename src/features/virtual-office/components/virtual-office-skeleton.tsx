import { Skeleton } from "@/components/ui/skeleton";

export function VirtualOfficeSkeleton() {
  return (
    <div
      aria-label="Loading virtual office"
      aria-busy="true"
      className="flex w-full flex-col gap-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2.5">
          <Skeleton className="h-8 w-52 max-w-full" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>

        <div className="flex shrink-0 gap-2.5">
          <Skeleton className="h-10 w-28 rounded-lg" />
          <Skeleton className="h-10 w-24 rounded-lg" />
        </div>
      </div>

      <div className="relative h-[540px] w-full overflow-hidden rounded-2xl sm:h-[620px] xl:h-[clamp(640px,72dvh,740px)]">
        <Skeleton className="absolute inset-0 rounded-2xl" />

        <Skeleton className="absolute top-5 left-6 hidden h-[390px] w-[240px] rounded-2xl bg-muted-foreground/15 sm:block" />

        <Skeleton className="absolute top-5 right-6 h-16 w-28 rounded-xl bg-muted-foreground/15" />

        <Skeleton className="absolute bottom-[92px] left-1/2 h-24 w-60 -translate-x-1/2 rounded-2xl bg-muted-foreground/15" />

        <Skeleton className="absolute bottom-5 left-1/2 h-14 w-72 max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-2xl bg-muted-foreground/15" />
      </div>
    </div>
  );
}
