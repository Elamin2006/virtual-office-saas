"use client";

import { SessionRow } from "@/features/sessions/components/session-row";
import type { SessionItem } from "@/features/sessions/data/sessions-mock";

interface SessionsListProps {
  sessions: readonly SessionItem[];
  ariaLabel: string;
  onOpenRecording: (session: SessionItem) => void;
  onJoin: (session: SessionItem) => void;
  onOpenDetails: (session: SessionItem) => void;
}

export function SessionsList({
  sessions,
  ariaLabel,
  onOpenRecording,
  onJoin,
  onOpenDetails,
}: SessionsListProps) {
  return (
    <section
      aria-label={ariaLabel}
      className="rounded-3xl border border-border bg-card p-4 sm:p-5"
    >
      {sessions.length === 0 ? (
        <div className="px-4 py-10 text-center">
          <p className="body-sm-medium text-foreground">
            No sessions in this range.
          </p>

          <p className="body-xs-regular mt-1 text-muted-foreground">
            Sessions you host will appear here once they are scheduled.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {sessions.map((session) => (
            <SessionRow
              key={session.id}
              session={session}
              onOpenRecording={onOpenRecording}
              onJoin={onJoin}
              onOpenDetails={onOpenDetails}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
