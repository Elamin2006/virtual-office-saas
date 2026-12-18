"use client";

import {
  SCHEDULE_AUDIENCE_OPTIONS,
  type ScheduleAudienceFilterValue,
} from "@/features/schedules/data/schedule-mock";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface ScheduleAudienceFilterProps {
  value: ScheduleAudienceFilterValue;
  onChange: (value: ScheduleAudienceFilterValue) => void;
}

export function ScheduleAudienceFilter({
  value,
  onChange,
}: ScheduleAudienceFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter schedule by audience"
      className="inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1"
    >
      {SCHEDULE_AUDIENCE_OPTIONS.map((option) => {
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
                ? "bg-[var(--form-focus-shadow)] text-[var(--action-primary-default)]"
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
