import { Button } from "@/components/ui/button";
import { BILLING_PLAN } from "@/features/plan-billing/data/billing-mock-data";

interface CurrentPlanCardProps {
  onAddPaymentMethod: () => void;
  onComparePlans: () => void;
}

export function CurrentPlanCard({
  onAddPaymentMethod,
  onComparePlans,
}: CurrentPlanCardProps) {
  return (
    <section
      aria-labelledby="current-plan-heading"
      className="flex min-w-0 flex-col justify-center rounded-2xl p-6 text-white shadow-sm sm:p-7"
      style={{
        background:
          "linear-gradient(110deg, #11183f 0%, #1d2c63 53%, #078e9d 100%)",
      }}
    >
      <p className="text-sm text-white/65">Current plan</p>

      <h2
        id="current-plan-heading"
        className="mt-3 text-xl font-bold tracking-tight sm:text-2xl"
      >
        {BILLING_PLAN.name}, {BILLING_PLAN.status.toLowerCase()}
      </h2>

      <p className="mt-2 text-sm leading-6 text-white/75">
        {BILLING_PLAN.daysRemaining} days left. Then $
        {BILLING_PLAN.pricePerSeat} per seat per month.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="40"
          variant="primary"
          className="!w-auto px-4 text-sm"
          onClick={onAddPaymentMethod}
        >
          Add payment method
        </Button>

        <button
          type="button"
          onClick={onComparePlans}
          className="inline-flex h-10 items-center justify-center rounded-lg border border-white/45 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Compare plans
        </button>
      </div>
    </section>
  );
}
