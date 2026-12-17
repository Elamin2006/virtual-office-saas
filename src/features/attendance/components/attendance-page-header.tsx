"use client";

import { Download } from "lucide-react";

import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface AttendancePageHeaderProps {
  title: string;
  description: string;
  onExport: () => void;
  exportDisabled?: boolean;
}

export function AttendancePageHeader({
  title,
  description,
  onExport,
  exportDisabled = false,
}: AttendancePageHeaderProps) {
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

      <button
        type="button"
        onClick={onExport}
        disabled={exportDisabled}
        title={exportDisabled ? "No attendance rows to export." : undefined}
        className={cn(
          "body-sm-medium inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-transparent px-4 text-slate-500 transition-colors hover:border-slate-400 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-slate-300 disabled:hover:text-slate-500",
          FOCUS_RING_CLASSES,
        )}
      >
        <Download aria-hidden="true" className="size-4" strokeWidth={1.75} />
        Export CSV
      </button>
    </header>
  );
}
