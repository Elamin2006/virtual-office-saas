import type { BillingInvoice } from "@/features/plan-billing/data/billing-mock-data";

interface InvoicesTableProps {
  invoices: BillingInvoice[];
  onDownloadInvoice: (invoice: BillingInvoice) => void;
}

export function InvoicesTable({
  invoices,
  onDownloadInvoice,
}: InvoicesTableProps) {
  return (
    <section
      aria-labelledby="invoices-heading"
      className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <h2
        id="invoices-heading"
        className="text-base font-semibold text-foreground"
      >
        Invoices
      </h2>

      <div className="mt-4 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[650px] border-collapse text-sm">
          <thead>
            <tr className="bg-muted text-xs text-muted-foreground">
              <th
                scope="col"
                className="rounded-l-lg px-4 py-3 text-left font-medium"
              >
                Month
              </th>

              <th scope="col" className="px-4 py-3 text-center font-medium">
                Plan
              </th>

              <th scope="col" className="px-4 py-3 text-center font-medium">
                Amount
              </th>

              <th scope="col" className="px-4 py-3 text-center font-medium">
                Status
              </th>

              <th
                scope="col"
                className="rounded-r-lg px-4 py-3 text-right font-medium"
              >
                <span className="sr-only">Invoice document</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {invoices.map((invoice) => (
              <tr
                key={invoice.id}
                className="border-b border-border last:border-0"
              >
                <td className="px-4 py-4 font-medium text-foreground">
                  {invoice.month}
                </td>

                <td className="px-4 py-4 text-center text-foreground">
                  {invoice.plan}
                </td>

                <td className="px-4 py-4 text-center font-medium text-foreground">
                  {invoice.amount}
                </td>

                <td className="px-4 py-4 text-center">
                  <InvoiceStatus status={invoice.status} />
                </td>

                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onDownloadInvoice(invoice)}
                    aria-label={`Download ${invoice.month} invoice PDF`}
                    className="inline-flex h-10 min-w-[66px] items-center justify-center rounded-lg border border-input px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 space-y-3 md:hidden">
        {invoices.map((invoice) => (
          <article
            key={invoice.id}
            className="rounded-xl border border-border p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-medium text-foreground">{invoice.month}</h3>

              <InvoiceStatus status={invoice.status} />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-muted-foreground">Plan</p>

                <p className="mt-1 text-sm text-foreground">{invoice.plan}</p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Amount</p>

                <p className="mt-1 text-sm font-medium text-foreground">
                  {invoice.amount}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onDownloadInvoice(invoice)}
              className="mt-4 inline-flex h-9 w-full items-center justify-center rounded-lg border border-input text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              PDF
            </button>
          </article>
        ))}
      </div>

      {invoices.length === 0 && (
        <p className="py-8 text-center text-sm text-muted-foreground">
          No invoices available.
        </p>
      )}
    </section>
  );
}

interface InvoiceStatusProps {
  status: BillingInvoice["status"];
}

function InvoiceStatus({ status }: InvoiceStatusProps) {
  const isTrial = status === "Trial";

  return (
    <span
      className={
        isTrial
          ? "inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"
          : "inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
      }
    >
      <span
        aria-hidden="true"
        className={
          isTrial
            ? "size-1.5 rounded-full bg-blue-500"
            : "size-1.5 rounded-full bg-emerald-600"
        }
      />

      {status}
    </span>
  );
}
