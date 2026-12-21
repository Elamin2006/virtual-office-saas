import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SessionDetailProps {
  label: string;
  children: ReactNode;
  className?: string;
}

/**
 * Label/value pair rendered inside a parent description list.
 */
export function SessionDetail({
  label,
  children,
  className,
}: SessionDetailProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <dt className="body-xs-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>

      <dd className="body-sm-medium mt-0.5 break-words text-foreground">
        {children}
      </dd>
    </div>
  );
}
