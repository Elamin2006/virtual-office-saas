"use client";

import { useState } from "react";

import { CurrentPlanCard } from "@/features/plan-billing/components/current-plan-card";
import { InvoicesTable } from "@/features/plan-billing/components/invoices-table";
import { UsageMetricsCard } from "@/features/plan-billing/components/usage-metrics-card";

import {
  BILLING_INVOICES,
  BILLING_USAGE,
  type BillingInvoice,
} from "@/features/plan-billing/data/billing-mock-data";

export function PlanBillingPage() {
  const [notice, setNotice] = useState<string | null>(null);

  function handleAddPaymentMethod() {
    setNotice(
      "Demo only: payment method setup is unavailable because no payment provider is connected.",
    );
  }

  function handleComparePlans() {
    setNotice(
      "Demo only: plan comparison is not connected to a subscription service.",
    );
  }

  function handleDownloadInvoice(invoice: BillingInvoice) {
    setNotice(
      `Demo only: the PDF for ${invoice.month} is not available for download.`,
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6">
      <header>
        <h1 className="text-heading-24 font-bold tracking-tight text-foreground">
          Plan & billing
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          You're on the Academy trial.
        </p>
      </header>

      {notice && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground"
        >
          <p>{notice}</p>

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotice(null)}
            className="shrink-0 font-medium text-foreground hover:text-primary"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-2">
        <UsageMetricsCard metrics={BILLING_USAGE} />

        <CurrentPlanCard
          onAddPaymentMethod={handleAddPaymentMethod}
          onComparePlans={handleComparePlans}
        />
      </div>

      <InvoicesTable
        invoices={BILLING_INVOICES}
        onDownloadInvoice={handleDownloadInvoice}
      />
    </div>
  );
}
