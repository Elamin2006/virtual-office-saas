import type { ReactNode } from "react";

import { MarketingFooter } from "@/features/marketing-home/components/marketing-footer";
import { MarketingHeader } from "@/features/marketing-home/components/marketing-header";

interface MarketingLayoutProps {
  children: ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-white text-slate-950">
      <MarketingHeader />

      <main className="flex-1">{children}</main>

      <MarketingFooter />
    </div>
  );
}
