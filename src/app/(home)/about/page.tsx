import type { Metadata } from "next";

import { MarketingAboutPage } from "@/features/marketing-about/pages/marketing-about-page";

export const metadata: Metadata = {
  title: "Cirvo | About",
  description:
    "Why Cirvo exists: a virtual office where remote teams share one place, with attendance numbers anyone can explain.",
};

export default function AboutPage() {
  return <MarketingAboutPage />;
}
