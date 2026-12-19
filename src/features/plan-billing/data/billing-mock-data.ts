export interface UsageMetric {
  id: string;
  label: string;
  used: number;
  limit: number;
  displayValue: string;
  percentage: number;
}

export interface BillingInvoice {
  id: string;
  month: string;
  plan: string;
  amount: string;
  status: "Trial" | "Paid";
}

export const BILLING_PLAN = {
  name: "Academy",
  status: "Trial",
  daysRemaining: 9,
  pricePerSeat: 8,
  currency: "USD",
} as const;

export const BILLING_USAGE: UsageMetric[] = [
  {
    id: "seats",
    label: "Seats",
    used: 46,
    limit: 60,
    displayValue: "46 / 60",
    percentage: 76.67,
  },
  {
    id: "spaces",
    label: "Spaces",
    used: 2,
    limit: 5,
    displayValue: "2 / 5",
    percentage: 40,
  },
  {
    id: "recording-storage",
    label: "Recording storage",
    used: 38,
    limit: 100,
    displayValue: "38 GB / 100 GB",
    percentage: 38,
  },
  {
    id: "guest-minutes",
    label: "Guest minutes",
    used: 1240,
    limit: 5000,
    displayValue: "1240 / 5000",
    percentage: 24.8,
  },
];

export const BILLING_INVOICES: BillingInvoice[] = [
  {
    id: "invoice-nov-2026",
    month: "Nov 2026",
    plan: "Starter → Academy",
    amount: "$0.00",
    status: "Trial",
  },
  {
    id: "invoice-oct-2026",
    month: "Oct 2026",
    plan: "Starter → Academy",
    amount: "$120.00",
    status: "Paid",
  },
  {
    id: "invoice-sep-2026",
    month: "Sep 2026",
    plan: "Starter → Academy",
    amount: "$120.00",
    status: "Paid",
  },
  {
    id: "invoice-aug-2026",
    month: "Aug 2026",
    plan: "Starter → Academy",
    amount: "$96.00",
    status: "Paid",
  },
];
