"use client";

import { Button } from "@/components/ui/button";
import { SessionStatusBadge } from "@/features/sessions/components/session-status-badge";
import { formatScheduleRange } from "@/features/schedules/data/schedule-mock";
import type { ScheduleEventTone } from "@/features/schedules/data/schedule-mock";
import {
  formatSessionParticipation,
  type SessionItem,
} from "@/features/sessions/data/sessions-mock";
import { cn } from "@/lib/utils";

const TONE_BAR_CLASSES: Record<ScheduleEventTone, string> = {
  violet: "bg-violet-500",
  blue: "bg-blue-500",
  teal: "bg-teal-700",
  pink: "bg-pink-500",
  amber: "bg-amber-500",
};

interface SessionRowProps {
  session: SessionItem;
  onOpenRecording: (session: SessionItem) => void;
  onJoin: (session: SessionItem) => void;
  onOpenDetails: (session: SessionItem) => void;
}

export function SessionRow({
  session,
  onOpenRecording,
  onJoin,
  onOpenDetails,
}: SessionRowProps) {
  const timeLabel = formatScheduleRange(session.startMinute, session.endMinute);
  const participationLabel = formatSessionParticipation(session.participation);

  return (
    <li className="flex flex-col gap-4 rounded-xl border border-border bg-card px-4 py-4 md:min-h-32.5 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-center md:gap-0">
        <p className="body-sm-regular w-26 shrink-0 text-muted-foreground">
          {session.dayLabel}
        </p>

        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className={cn(
              "min-h-10 w-1 shrink-0 self-stretch rounded-full",
              TONE_BAR_CLASSES[session.tone],
            )}
          />

          <div className="flex min-w-0 flex-col gap-1 md:flex-row md:items-center md:gap-4">
            <div className="min-w-0">
              <h3 className="body-sm-medium text-foreground">
                {session.title}
              </h3>

              <p className="body-sm-regular text-muted-foreground">
                {timeLabel}, {session.location}
              </p>
            </div>

            <p className="body-sm-regular text-muted-foreground">
              {participationLabel}
            </p>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <SessionStatusBadge status={session.status} />

        {session.status === "done" ? (
          <Button
            type="button"
            variant="outline"
            size="40"
            disabled={!session.recordingAvailable}
            title={
              session.recordingAvailable
                ? undefined
                : "No recording is available for this session"
            }
            aria-label={`Open recording for ${session.title} on ${session.dayLabel}`}
            onClick={() => onOpenRecording(session)}
            className="w-auto! text-muted-foreground! disabled:opacity-60"
          >
            Recording
          </Button>
        ) : session.status === "today" ? (
          <Button
            type="button"
            size="40"
            aria-label={`Join ${session.title} on ${session.dayLabel}`}
            onClick={() => onJoin(session)}
            className="w-auto!"
          >
            Join
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="40"
            aria-label={`View details for ${session.title} on ${session.dayLabel}`}
            onClick={() => onOpenDetails(session)}
            className="w-auto! text-muted-foreground!"
          >
            Details
          </Button>
        )}
      </div>
    </li>
  );
}
