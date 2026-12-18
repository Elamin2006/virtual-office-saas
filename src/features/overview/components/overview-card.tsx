import type { ReactNode } from "react";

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
}

export function OverviewCardHeader({
  title,
  action,
  className,
}: OverviewCardHeaderProps) {
  return (
    <div
      className={cn("mb-4 flex items-center justify-between gap-3", className)}
    >
      <h2 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
        {title}
      </h2>

      {action}
    </div>
  );
}
