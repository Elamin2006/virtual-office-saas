"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { PATHS } from "@/lib/paths";
import { Container } from "@/components/shared/container";

type BillingPeriod = "monthly" | "yearly";
type PricingVariant = "overview" | "page";

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: readonly string[];
  cta: string;
  href: string;
  featured?: boolean;
}

interface PricingSectionProps {
  variant?: PricingVariant;
}

interface ComparisonRow {
  label: string;
  starter: string;
  academy: string;
  institution: string;
  included?: boolean;
}

interface ComparisonGroup {
  title: string;
  rows: readonly ComparisonRow[];
}

const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For a single cohort getting started.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "Up to 15 members",
      "1 workspace, 4 rooms",
      "Daily attendance report",
      "CSV export",
    ],
    cta: "Start free",
    href: PATHS.register,
  },
  {
    id: "academy",
    name: "Academy",
    description: "For mentors and students across several teams.",
    monthlyPrice: 8,
    yearlyPrice: 80 / 12,
    features: [
      "Unlimited members",
      "5 workspaces, unlimited rooms",
      "Weekly & monthly reports",
      "Google Drive recordings",
      "Guest & passwordless links",
    ],
    cta: "Start 14-day trial",
    href: PATHS.register,
    featured: true,
  },
  {
    id: "institution",
    name: "Institution",
    description: "For schools and companies with compliance needs.",
    monthlyPrice: 14,
    yearlyPrice: 140 / 12,
    features: [
      "Everything in Academy",
      "Custom retention policies",
      "Advanced analytics",
      "Dedicated support",
    ],
    cta: "Talk to sales",
    href: "/contact",
  },
];

const COMPARISON_GROUPS: readonly ComparisonGroup[] = [
  {
    title: "Workspace & members",
    rows: [
      {
        label: "Members",
        starter: "Up to 15",
        academy: "Unlimited",
        institution: "Unlimited",
      },
      {
        label: "Workspaces",
        starter: "1",
        academy: "5",
        institution: "5",
      },
      {
        label: "Rooms",
        starter: "4",
        academy: "Unlimited",
        institution: "Unlimited",
      },
      {
        label: "Virtual office",
        starter: "Included",
        academy: "Included",
        institution: "Included",
        included: true,
      },
      {
        label: "Attendance tracking",
        starter: "Included",
        academy: "Included",
        institution: "Included",
        included: true,
      },
      {
        label: "Audit log",
        starter: "Included",
        academy: "Included",
        institution: "Included",
        included: true,
      },
    ],
  },
  {
    title: "Reporting & recordings",
    rows: [
      {
        label: "Attendance reports",
        starter: "Daily",
        academy: "Weekly & monthly",
        institution: "Weekly & monthly",
      },
      {
        label: "CSV export",
        starter: "Included",
        academy: "Not listed",
        institution: "Not listed",
        included: true,
      },
      {
        label: "Google Drive recordings",
        starter: "Not listed",
        academy: "Included",
        institution: "Included",
        included: true,
      },
    ],
  },
  {
    title: "Access, governance & support",
    rows: [
      {
        label: "Guest & passwordless links",
        starter: "Not listed",
        academy: "Included",
        institution: "Included",
        included: true,
      },
      {
        label: "Custom retention policies",
        starter: "Not listed",
        academy: "Not listed",
        institution: "Included",
        included: true,
      },
      {
        label: "Advanced analytics",
        starter: "Not listed",
        academy: "Not listed",
        institution: "Included",
        included: true,
      },
      {
        label: "Dedicated support",
        starter: "Not listed",
        academy: "Not listed",
        institution: "Included",
        included: true,
      },
    ],
  },
];

function formatPrice(price: number): string {
  return Number.isInteger(price) ? String(price) : price.toFixed(2);
}

function getPrice(plan: PricingPlan, billing: BillingPeriod): string {
  return formatPrice(
    billing === "monthly" ? plan.monthlyPrice : plan.yearlyPrice,
  );
}

function PricingCard({
  plan,
  billing,
}: {
  plan: PricingPlan;
  billing: BillingPeriod;
}) {
  const featured = Boolean(plan.featured);

  return (
    <article
      className={cn(
        "relative flex min-h-105 flex-col rounded-2xl border p-5 sm:p-6",
        featured
          ? "border-[#10162f] bg-[#10162f] text-white"
          : "border-slate-200 bg-white text-slate-950",
      )}
    >
      <div className="min-h-26">
        {featured && (
          <span className="inline-flex items-center rounded-full bg-violet-600 px-3 py-1 text-[10px] font-medium text-white">
            Most teams
          </span>
        )}

        <h3
          className={cn(
            "text-sm font-medium leading-6",
            featured ? "mt-2" : "pt-8",
          )}
        >
          {plan.name}
        </h3>

        <p
          className={cn(
            "mt-1 text-xs leading-5",
            featured ? "text-slate-300" : "text-slate-500",
          )}
        >
          {plan.description}
        </p>
      </div>

      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-3xl font-semibold tracking-tight sm:text-4xl">
          ${getPrice(plan, billing)}
        </span>

        <span
          className={cn(
            "text-[10px] sm:text-xs",
            featured ? "text-slate-300" : "text-slate-500",
          )}
        >
          / seat / month
        </span>
      </div>

      {billing === "yearly" && (
        <p className="mt-1 text-[10px] text-slate-400">Billed annually</p>
      )}

      <ul className="mt-6 flex-1 space-y-2">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className={cn(
              "flex items-start gap-2 text-xs leading-5 sm:text-sm",
              featured ? "text-slate-100" : "text-slate-800",
            )}
          >
            <Check
              aria-hidden="true"
              strokeWidth={2.5}
              className={cn(
                "mt-0.5 size-3.5 shrink-0",
                featured ? "text-white" : "text-violet-600",
              )}
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href={plan.href}
        className={cn(
          "mt-8 inline-flex h-10 w-full items-center justify-center rounded-md border px-4 text-xs font-medium transition-colors sm:h-11",
          featured
            ? "border-transparent bg-[linear-gradient(90deg,#7e68ff_0%,#1aa5d3_50%,#2f8bff_100%)] text-white hover:brightness-105"
            : "border-slate-300 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-800",
        )}
      >
        {plan.cta}
      </Link>
    </article>
  );
}

function BillingToggle({
  billing,
  onChange,
}: {
  billing: BillingPeriod;
  onChange: (value: BillingPeriod) => void;
}) {
  return (
    <div
      className="inline-flex items-center gap-1 rounded-lg border border-white bg-white p-1 shadow-sm"
      aria-label="Billing period"
    >
      <button
        type="button"
        aria-pressed={billing === "monthly"}
        onClick={() => onChange("monthly")}
        className={cn(
          "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
          billing === "monthly"
            ? "bg-[linear-gradient(90deg,#7e68ff_0%,#1aa5d3_100%)] text-white"
            : "text-slate-500 hover:bg-slate-50",
        )}
      >
        Monthly
      </button>

      <button
        type="button"
        aria-pressed={billing === "yearly"}
        onClick={() => onChange("yearly")}
        className={cn(
          "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
          billing === "yearly"
            ? "bg-[linear-gradient(90deg,#7e68ff_0%,#1aa5d3_100%)] text-white"
            : "text-slate-500 hover:bg-slate-50",
        )}
      >
        Yearly · 2 months free
      </button>
    </div>
  );
}

function PricingComparisonTable({ billing }: { billing: BillingPeriod }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div
        className="overflow-x-auto"
        role="region"
        aria-label="Pricing plan comparison"
        tabIndex={0}
      >
        <table className="w-full min-w-170 border-collapse text-left text-xs">
          <thead>
            <tr className="h-22.5">
              <th
                scope="col"
                className="w-[31%] px-5 py-4 text-left align-middle"
              >
                <span className="block text-sm font-semibold text-slate-800">
                  Plan features
                </span>
                <span className="mt-1 block text-[10px] font-normal text-slate-400">
                  {billing === "monthly" ? "Monthly billing" : "Yearly billing"}
                </span>
              </th>

              {PRICING_PLANS.map((plan) => (
                <th
                  key={plan.id}
                  scope="col"
                  className={cn(
                    "px-4 py-3 text-center align-middle",
                    plan.featured && "bg-[#10162f] text-white",
                  )}
                >
                  {plan.featured && (
                    <span className="mb-1 block text-[9px] font-normal text-slate-300">
                      Most teams
                    </span>
                  )}

                  <span className="block text-sm font-semibold">
                    {plan.name}
                  </span>

                  <span
                    className={cn(
                      "mt-1 block text-[10px] font-normal",
                      plan.featured ? "text-slate-300" : "text-slate-400",
                    )}
                  >
                    ${getPrice(plan, billing)} / seat / month
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {COMPARISON_GROUPS.map((group) => (
              <FragmentGroup key={group.title} group={group} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FragmentGroup({ group }: { group: ComparisonGroup }) {
  return (
    <>
      <tr>
        <th
          colSpan={4}
          scope="colgroup"
          className="bg-[#f1f1f1] px-5 py-2 text-left text-[10px] font-semibold text-slate-700"
        >
          {group.title}
        </th>
      </tr>

      {group.rows.map((row) => (
        <tr key={row.label} className="border-t border-slate-200">
          <th
            scope="row"
            className="px-5 py-3.5 text-left font-medium text-slate-700"
          >
            {row.label}
          </th>

          {(["starter", "academy", "institution"] as const).map((plan) => {
            const value = row[plan];

            return (
              <td
                key={plan}
                className={cn(
                  "px-4 py-3.5 text-center",
                  plan === "academy" && "bg-[#f1f1f1]",
                  row.included && value === "Included"
                    ? "font-medium text-[#6250d9]"
                    : value === "Not listed"
                      ? "text-slate-400"
                      : "text-slate-700",
                )}
              >
                {value}
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}


function PricingOverview() {
  return (
    <section
      id="pricing"
      aria-labelledby="marketing-pricing-heading"
      className="scroll-mt-20 bg-neutral-100"
    >
      <Container className="py-12 sm:py-16">
        <div className="text-center">
          <h2
            id="marketing-pricing-heading"
            className="text-heading-32 font-bold tracking-tight text-slate-900"
          >
            Priced per seat, billed simply
          </h2>

          <p className="mt-4 text-base leading-6 text-slate-500 sm:text-lg">
            Every plan includes the virtual office, attendance and audit log.
          </p>
        </div>

        <div className="mt-8 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <PricingCard key={plan.id} plan={plan} billing="monthly" />
          ))}
        </div>
      </Container>
    </section>
  );
}


function FullPricingPage() {
  const [billing, setBilling] = useState<BillingPeriod>("monthly");

  return (
    <>
      <section
        aria-labelledby="pricing-page-heading"
        className="bg-[linear-gradient(110deg,#faf9fc_0%,#f0effb_48%,#dceafd_100%)]"
      >
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-14">
          <div className="text-center">
            <h1
              id="pricing-page-heading"
              className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[40px] lg:leading-tight"
            >
              Priced per seat, billed simply
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
              Every plan includes the virtual office, attendance and audit log.
            </p>

            <div className="mt-6 flex justify-center">
              <BillingToggle billing={billing} onChange={setBilling} />
            </div>
          </div>

          <div className="mt-6 grid items-stretch gap-4 sm:mt-8 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <PricingCard key={plan.id} plan={plan} billing={billing} />
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="pricing-comparison-heading"
        className="bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-14">
          <div className="text-center">
            <h2
              id="pricing-comparison-heading"
              className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
            >
              Compare plans in detail
            </h2>

            <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm">
              Compare limits and included features. Prices shown are for{" "}
              {billing} billing.
            </p>
          </div>

          <div className="mt-6 sm:mt-8">
            <PricingComparisonTable billing={billing} />
          </div>

          <p className="mt-4 text-[10px] leading-5 text-slate-400">
            Institution includes everything in Academy. “Not listed” means the
            current plan description does not specify that feature.
          </p>
        </div>
      </section>
    </>
  );
}

export function PricingSection({ variant = "overview" }: PricingSectionProps) {
  if (variant === "page") {
    return <FullPricingPage />;
  }

  return <PricingOverview />;
}
