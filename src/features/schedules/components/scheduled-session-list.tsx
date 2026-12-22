"use client";

import type { ReactNode } from "react";

import type { ScheduledSessionRecord } from "@/features/schedules/api/schedules-api";
import { ScheduledSessionRow } from "@/features/schedules/components/scheduled-session-row";

interface ScheduledSessionListProps {
  sessions: readonly ScheduledSessionRecord[];
  fallbackTimeZone: string | null;
  ariaLabel: string;
  emptyTitle: string;
  emptyMessage: string;
  showDate?: boolean;
  onOpenDetails: (session: ScheduledSessionRecord) => void;
  footer?: ReactNode;
}

export function ScheduledSessionList({
  sessions,
  fallbackTimeZone,
  ariaLabel,
  emptyTitle,
  emptyMessage,
  showDate = true,
  onOpenDetails,
  footer,
}: ScheduledSessionListProps) {
  return (
    <section
      aria-label={ariaLabel}
      className="rounded-2xl border border-border bg-card p-4 sm:p-5"
    >
      {sessions.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center">
          <p className="body-md-medium font-semibold text-foreground">
            {emptyTitle}
          </p>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            {emptyMessage}
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {sessions.map((session) => (
            <ScheduledSessionRow
              key={session.id}
              session={session}
              fallbackTimeZone={fallbackTimeZone}
              showDate={showDate}
              onOpenDetails={onOpenDetails}
            />
          ))}
        </ul>
      )}

      {footer}
    </section>
  );
}
