import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { DemoDataBadge } from "@/features/dashboard/components/demo-data-badge";

interface DashboardSectionCardProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  isDemo?: boolean;
}

export function DashboardSectionCard({
  title,
  action,
  children,
  className,
  isDemo = false,
}: DashboardSectionCardProps) {
  return (
    <section
      className={cn(
        "min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-6",
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h2 className="text-base font-bold tracking-tight text-foreground">
            {title}
          </h2>

          {isDemo ? <DemoDataBadge /> : null}
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}
