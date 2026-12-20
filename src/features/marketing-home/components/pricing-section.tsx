import Link from "next/link";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PATHS } from "@/lib/paths";
import { cn } from "@/lib/utils";

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: string;
  features: readonly string[];
  cta: string;
  href: string;
  featured?: boolean;
}

const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For a single cohort getting started.",
    price: "$0",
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
    price: "$8",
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
    price: "$14",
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

const PRICING_HEADING_ID = "marketing-pricing-heading";

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby={PRICING_HEADING_ID}
      className="scroll-mt-20 bg-neutral-100"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Section heading */}
        <div className="text-center">
          <h2
            id={PRICING_HEADING_ID}
            className="text-heading-32 font-bold tracking-tight text-slate-900"
          >
            Priced per seat, billed simply
          </h2>

          <p className="mt-4 text-base leading-6 text-slate-500 sm:text-lg">
            Every plan includes the virtual office, attendance and audit log.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={cn(
                "relative flex min-h-135 flex-col rounded-3xl border p-6 sm:p-7",
                plan.featured
                  ? "border-[#10162f] bg-[#10162f] text-white"
                  : "border-slate-200 bg-white text-slate-950",
              )}
            >
              {/* Plan information */}
              <div className="min-h-31.5">
                {plan.featured ? (
                  <span className="inline-flex items-center rounded-full bg-violet-600 px-3 py-1 text-xs font-medium text-white">
                    Most teams
                  </span>
                ) : null}

                <h3
                  className={cn(
                    "text-base font-medium leading-6",
                    plan.featured ? "mt-3" : "pt-11",
                  )}
                >
                  {plan.name}
                </h3>

                <p
                  className={cn(
                    "mt-2 text-sm leading-5",
                    plan.featured ? "text-slate-300" : "text-slate-500",
                  )}
                >
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-heading-48 font-bold tracking-tight">
                  {plan.price}
                </span>

                <span
                  className={cn(
                    "text-sm",
                    plan.featured ? "text-slate-300" : "text-slate-500",
                  )}
                >
                  / seat / month
                </span>
              </div>

              {/* Features */}
              <ul className="mt-7 flex-1 space-y-2.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className={cn(
                      "flex items-start gap-2.5 text-base leading-6",
                      plan.featured ? "text-slate-100" : "text-slate-800",
                    )}
                  >
                    <Check
                      aria-hidden="true"
                      strokeWidth={2.5}
                      className={cn(
                        "mt-1 size-4 shrink-0",
                        plan.featured ? "text-white" : "text-violet-600",
                      )}
                    />

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                render={<Link href={plan.href} />}
                variant={plan.featured ? "primary" : "outline"}
                size="48"
                className={cn(
                  "mt-8 h-12! w-full! max-w-none! rounded-lg px-4",
                  plan.featured
                    ? "text-white"
                    : "border border-slate-300! bg-white! text-slate-500! hover:bg-slate-50! hover:text-slate-700!",
                )}
              >
                {plan.cta}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
