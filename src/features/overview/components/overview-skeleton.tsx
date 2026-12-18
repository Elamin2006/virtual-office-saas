function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-muted ${className ?? ""}`}
    />
  );
}

export function OverviewSkeleton() {
  return (
    <div aria-label="Loading overview" aria-busy="true" className="space-y-6">
      <div className="flex flex-col justify-between gap-4 xl:flex-row">
        <div className="space-y-3">
          <SkeletonBlock className="h-8 w-64 max-w-full" />
          <SkeletonBlock className="h-4 w-80 max-w-full" />
        </div>

        <SkeletonBlock className="h-11 w-full xl:w-110" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 5 }, (_, index) => (
          <SkeletonBlock
            key={index}
            className={`h-32 ${index === 0 ? "xl:col-span-2" : ""}`}
          />
        ))}
      </div>

      <div className="space-y-5 rounded-2xl border border-border bg-card p-5">
        <div className="flex flex-wrap justify-between gap-4">
          <SkeletonBlock className="h-7 w-48" />
          <SkeletonBlock className="h-10 w-64 max-w-full" />
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          {Array.from({ length: 2 }, (_, index) => (
            <SkeletonBlock key={index} className="h-24" />
          ))}
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.9fr_0.95fr]">
        <SkeletonBlock className="h-85" />
        <SkeletonBlock className="h-85" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.9fr_0.95fr]">
        <SkeletonBlock className="h-90" />
        <SkeletonBlock className="h-90" />
      </div>
    </div>
  );
}
