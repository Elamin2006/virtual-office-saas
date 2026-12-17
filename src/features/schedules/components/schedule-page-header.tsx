import type { ReactNode } from "react";

interface SchedulePageHeaderProps {
  title: string;
  description: string;
  actions?: ReactNode;
}

export function SchedulePageHeader({
  title,
  description,
  actions,
}: SchedulePageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-heading-32 font-bold tracking-tight text-foreground">
          {title}
        </h1>

        <p className="body-sm-regular mt-1.5 text-muted-foreground">
          {description}
        </p>
      </div>

      {actions ? (
        <div className="flex shrink-0 items-center gap-2.5">{actions}</div>
      ) : null}
    </header>
  );
}
