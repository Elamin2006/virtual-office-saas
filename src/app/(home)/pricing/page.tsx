import type { Metadata } from "next";

import { PricingSection } from "@/components/shared/pricing-section";

export const metadata: Metadata = {
  title: "Pricing | Cirvo",
  description:
    "Compare Cirvo pricing plans. Find the right virtual office, attendance, reporting, and collaboration features for your team.",
};

export default function PricingPage() {
  return <PricingSection variant="page" />;
}
