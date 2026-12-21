import { Skeleton } from "@/components/ui/skeleton";

const PLAN_PLACEHOLDERS = ["starter", "academy", "institution"];

const TABLE_ROWS = [
  "members",
  "workspaces",
  "rooms",
  "virtual-office",
  "attendance",
  "audit-log",
  "reports",
  "recordings",
  "access",
];

export function PricingSectionSkeleton() {
  return (
    <div role="status" aria-busy="true" className="bg-white">
      <span className="sr-only">Loading pricing information...</span>

      <section className="bg-[linear-gradient(110deg,#faf9fc_0%,#f0effb_48%,#dceafd_100%)]">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
          <div className="flex flex-col items-center">
            <Skeleton className="h-10 w-full max-w-xl bg-slate-200/80" />

            <Skeleton className="mt-4 h-5 w-4/5 max-w-md bg-slate-200/70" />

            <Skeleton className="mt-7 h-10 w-60 rounded-lg bg-white" />
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {PLAN_PLACEHOLDERS.map((plan) => (
              <div
                key={plan}
                className="flex min-h-105 flex-col rounded-2xl border border-slate-200 bg-white p-6"
              >
                <Skeleton className="h-5 w-24 bg-slate-200/80" />

                <Skeleton className="mt-3 h-4 w-4/5 bg-slate-200/70" />

                <Skeleton className="mt-7 h-10 w-28 bg-slate-200/80" />

                <div className="mt-8 flex-1 space-y-4">
                  {TABLE_ROWS.slice(0, 5).map((row) => (
                    <Skeleton
                      key={row}
                      className="h-4 w-full bg-slate-200/70"
                    />
                  ))}
                </div>

                <Skeleton className="mt-8 h-11 w-full rounded-md bg-slate-200/80" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Skeleton className="mx-auto h-8 w-64 bg-slate-200/80" />

          <Skeleton className="mx-auto mt-3 h-4 w-80 max-w-full bg-slate-200/70" />

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid grid-cols-4 gap-4 bg-white p-5">
              {PLAN_PLACEHOLDERS.map((plan) => (
                <Skeleton key={plan} className="h-8 bg-slate-200/80" />
              ))}
            </div>

            {TABLE_ROWS.map((row) => (
              <div
                key={row}
                className="grid grid-cols-4 gap-4 border-t border-slate-200 p-5"
              >
                {PLAN_PLACEHOLDERS.map((plan) => (
                  <Skeleton key={plan} className="h-4 bg-slate-200/70" />
                ))}
                <span className="sr-only">{row}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
