import type { ReactNode } from "react";

import { MarketingFooter } from "@/features/marketing-home/components/marketing-footer";
import { MarketingHeader } from "@/features/marketing-home/components/marketing-header";

interface MarketingLayoutProps {
  children: ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground transition-colors 
    duration-200">
      <MarketingHeader />

      <main className="min-w-0 flex-1">{children}</main>

      <MarketingFooter />
    </div>
  );
}
