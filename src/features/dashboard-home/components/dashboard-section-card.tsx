import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface DashboardSectionCardProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function DashboardSectionCard({
  title,
  action,
  children,
  className,
}: DashboardSectionCardProps) {
  return (
    <section
      className={cn(
        "min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-6",
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-bold tracking-tight text-foreground">
          {title}
        </h2>

        {action}
      </div>

      {children}
    </section>
  );
}
