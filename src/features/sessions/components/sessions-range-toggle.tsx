"use client";

import {
  SESSIONS_RANGE_META,
  SESSIONS_RANGE_ORDER,
  type SessionsRangeValue,
} from "@/features/sessions/data/sessions-mock";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface SessionsRangeToggleProps {
  value: SessionsRangeValue;
  onChange: (value: SessionsRangeValue) => void;
}

export function SessionsRangeToggle({
  value,
  onChange,
}: SessionsRangeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Choose sessions range"
      className="inline-flex items-center gap-1 rounded-xl border border-border bg-muted/60 p-1"
    >
      {SESSIONS_RANGE_ORDER.map((range) => {
        const isActive = range === value;

        return (
          <button
            key={range}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(range)}
            className={cn(
              "body-sm-medium rounded-lg px-4 py-2 whitespace-nowrap transition-colors",
              FOCUS_RING_CLASSES,
              isActive
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {SESSIONS_RANGE_META[range].label}
          </button>
        );
      })}
    </div>
  );
}
