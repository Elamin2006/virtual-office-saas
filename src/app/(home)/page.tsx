import type { Metadata } from "next";

import { MarketingHomePage } from "@/features/marketing-home/pages/marketing-home-page";

export const metadata: Metadata = {
  title: "Cirvo | Virtual Office",
  description:
    "Cirvo is the virtual office where teams meet, collaborate, and track attendance from schedule to report.",
};

export default function HomePage() {
  return <MarketingHomePage />;
}
