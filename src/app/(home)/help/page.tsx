import type { Metadata } from "next";

import { HelpCenterPage } from "@/features/help-center/pages/help-center-page";

export const metadata: Metadata = {
  title: "Help Center | Cirvo",
  description:
    "Find guides and answers about Cirvo, virtual office, attendance, recordings, reports and account management.",
};

export default function HelpPage() {
  return <HelpCenterPage />;
}
