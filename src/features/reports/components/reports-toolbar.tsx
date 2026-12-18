"use client";

import { Button } from "@/components/ui/button";
import {
  REPORT_PERIODS,
  type ReportPeriod,
} from "@/features/reports/data/reports-mock";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface ReportsToolbarProps {
  period: ReportPeriod;
  onPeriodChange: (period: ReportPeriod) => void;
  onEmailSchedule: () => void;
}

export function ReportsToolbar({
  period,
  onPeriodChange,
  onEmailSchedule,
}: ReportsToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 sm:gap-7">
      <div
        role="group"
        aria-label="Report period"
        className="grid w-full grid-cols-3 rounded-xl border border-border bg-card p-1 sm:w-[410px]"
      >
        {REPORT_PERIODS.map((option) => {
          const isActive = option.value === period;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onPeriodChange(option.value)}
              className={cn(
                "body-sm-medium h-9 rounded-lg border px-4 transition-colors",
                FOCUS_RING_CLASSES,
                isActive
                  ? "border-[var(--action-primary-default)]/40 bg-[var(--form-focus-shadow)] text-[var(--action-primary-default)]"
                  : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <Button
        type="button"
        size="48"
        onClick={onEmailSchedule}
        className="h-10! w-auto! rounded-lg px-4 text-sm! font-medium!"
      >
        Email schedule
      </Button>
    </div>
  );
}
