import type { Metadata } from "next";

import { SecurityPage } from "@/features/marketing-security/pages/security-page";

export const metadata: Metadata = {
  title: "Security & Privacy | Cirvo",
  description:
    "Learn how Cirvo protects organizational data through organization isolation, server-side permissions, audit logs, encryption, and retention policies.",
};

export default function SecurityRoute() {
  return <SecurityPage />;
}
