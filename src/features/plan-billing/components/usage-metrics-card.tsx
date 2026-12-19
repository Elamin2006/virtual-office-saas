import type { UsageMetric } from "@/features/plan-billing/data/billing-mock-data";

interface UsageMetricsCardProps {
  metrics: UsageMetric[];
}

export function UsageMetricsCard({ metrics }: UsageMetricsCardProps) {
  return (
    <section
      aria-labelledby="usage-heading"
      className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <h2
        id="usage-heading"
        className="text-base font-semibold text-foreground"
      >
        Usage this month
      </h2>

      <div className="mt-3.5 space-y-4">
        {metrics.map((metric) => (
          <div key={metric.id} className="space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-foreground">
                {metric.label}
              </span>

              <span className="shrink-0 text-xs text-muted-foreground sm:text-sm">
                {metric.displayValue}
              </span>
            </div>

            <div
              role="progressbar"
              aria-label={`${metric.label} usage`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(metric.percentage)}
              className="h-1.5 w-full overflow-hidden rounded-full bg-muted-foreground/40"
            >
              <div
                className="h-full rounded-full transition-[width] duration-500"
                style={{
                  width: `${metric.percentage}%`,
                  background:
                    "linear-gradient(90deg, #8065ff 0%, #20a5d1 100%)",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
