import type { ReactNode } from "react";

import { DemoDataBadge } from "@/features/dashboard/components/demo-data-badge";
import { cn } from "@/lib/utils";

interface OverviewCardProps {
  children: ReactNode;
  className?: string;
}

export function OverviewCard({ children, className }: OverviewCardProps) {
  return (
    <section
      className={cn(
        "min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5",
        className,
      )}
    >
      {children}
    </section>
  );
}

interface OverviewCardHeaderProps {
  title: string;
  action?: ReactNode;
  className?: string;
  isDemo?: boolean;
}

export function OverviewCardHeader({
  title,
  action,
  className,
  isDemo = false,
}: OverviewCardHeaderProps) {
  return (
    <div
      className={cn("mb-4 flex items-center justify-between gap-3", className)}
    >
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <h2 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
          {title}
        </h2>

        {isDemo ? <DemoDataBadge /> : null}
      </div>

      {action}
    </div>
  );
}
