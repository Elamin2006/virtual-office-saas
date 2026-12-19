import { Skeleton } from "@/components/ui/skeleton";

type DashboardHomeSkeletonVariant = "mentor" | "student";

interface DashboardHomeSkeletonProps {
  variant?: DashboardHomeSkeletonVariant;
}

export function DashboardHomeSkeleton({
  variant = "mentor",
}: DashboardHomeSkeletonProps) {
  const isStudent = variant === "student";

  return (
    <div
      aria-label="Loading dashboard home"
      aria-busy="true"
      className="mx-auto w-full max-w-[1600px] space-y-6"
    >
      <div className="space-y-2.5">
        <Skeleton className="h-8 w-64 max-w-full" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>

      <div className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2.5">
            <Skeleton className="h-4 w-52 max-w-full" />
            <Skeleton className="h-7 w-80 max-w-full" />
            <Skeleton className="h-4 w-72 max-w-full" />
          </div>

          <div className="flex flex-wrap gap-3">
            <Skeleton className="h-10 w-32 rounded-lg" />
            {!isStudent && <Skeleton className="h-10 w-36 rounded-lg" />}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="flex min-h-26 flex-col justify-center rounded-2xl border border-border bg-card px-5 py-4"
          >
            <Skeleton className="h-4 w-32 max-w-full" />
            <Skeleton className="mt-2 h-7 w-16" />
            <Skeleton className="mt-2 h-3 w-24 max-w-full" />
          </div>
        ))}
      </div>

      {isStudent ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <SkeletonSectionCard rows={1} withNote />
          <SkeletonSectionCard rows={1} hideHeaderAction />
          <SkeletonSectionCard rows={2} />
        </div>
      ) : (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <SkeletonSectionCard rows={2} hideHeaderAction />
          <SkeletonSectionCard rows={3} />
        </div>
      )}
    </div>
  );
}

interface SkeletonSectionCardProps {
  rows: number;
  withNote?: boolean;
  hideHeaderAction?: boolean;
}

function SkeletonSectionCard({
  rows,
  withNote = false,
  hideHeaderAction = false,
}: SkeletonSectionCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <Skeleton className="h-5 w-36 max-w-full" />
        {!hideHeaderAction && <Skeleton className="h-4 w-20" />}
      </div>

      <div className="divide-y divide-border">
        {Array.from({ length: rows }, (_, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Skeleton className="h-9 w-0.75 shrink-0 rounded-full" />

              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-32 max-w-full" />
                <Skeleton className="h-3 w-48 max-w-full" />
              </div>
            </div>

            <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
          </div>
        ))}
      </div>

      {withNote && <Skeleton className="mt-4 h-16 w-full rounded-xl" />}
    </div>
  );
}
