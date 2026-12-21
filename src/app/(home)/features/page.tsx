import type { Metadata } from "next";

import { MarketingFeaturesPage } from "@/features/marketing-features/pages/marketing-features-page";

export const metadata: Metadata = {
  title: "Cirvo | Features",
  description:
    "Virtual office, smart attendance, reports, schedules, Google Drive recordings, and scoped access links that work together in Cirvo.",
};

export default function FeaturesPage() {
  return <MarketingFeaturesPage />;
}
