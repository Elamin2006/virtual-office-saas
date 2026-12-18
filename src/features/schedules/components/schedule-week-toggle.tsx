"use client";

import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

export type ScheduleWeekValue = "this" | "next";

const WEEK_OPTIONS: readonly {
  value: ScheduleWeekValue;
  label: string;
}[] = [
  { value: "this", label: "This week" },
  { value: "next", label: "Next week" },
];

interface ScheduleWeekToggleProps {
  value: ScheduleWeekValue;
  onChange: (value: ScheduleWeekValue) => void;
}

export function ScheduleWeekToggle({
  value,
  onChange,
}: ScheduleWeekToggleProps) {
  return (
    <div
      role="group"
      aria-label="Choose schedule week"
      className="inline-flex items-center gap-1 rounded-xl border border-border bg-muted/60 p-1"
    >
      {WEEK_OPTIONS.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "body-sm-medium rounded-lg px-4 py-2 transition-colors",
              FOCUS_RING_CLASSES,
              isActive
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
