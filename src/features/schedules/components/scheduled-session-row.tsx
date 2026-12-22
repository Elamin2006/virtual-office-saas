"use client";

import { Video } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getMemberName } from "@/features/members/lib/member-display";
import type { ScheduledSessionRecord } from "@/features/schedules/api/schedules-api";
import { ScheduledSessionStateBadge } from "@/features/schedules/components/scheduled-session-state-badge";
import {
  formatScheduledSessionDate,
  formatScheduledSessionTime,
  formatScheduleTimeZoneLabel,
} from "@/features/schedules/lib/schedule-display";
import { getRoomName } from "@/features/workspaces/lib/workspace-display";

interface ScheduledSessionRowProps {
  session: ScheduledSessionRecord;
  fallbackTimeZone: string | null;
  showDate?: boolean;
  onOpenDetails: (session: ScheduledSessionRecord) => void;
}

export function ScheduledSessionRow({
  session,
  fallbackTimeZone,
  showDate = true,
  onOpenDetails,
}: ScheduledSessionRowProps) {
  const title = session.membership
    ? getMemberName(session.membership)
    : "Unassigned session";
  const dateLabel = formatScheduledSessionDate(session, fallbackTimeZone);
  const timeLabel = formatScheduledSessionTime(session, fallbackTimeZone);
  const timeZoneLabel = formatScheduleTimeZoneLabel(
    session.timezone,
    fallbackTimeZone,
  );
  const roomLabel = session.room ? getRoomName(session.room) : "No room";
  const recordingsCount = session.recordings.length;

  return (
    <li className="flex flex-col gap-4 rounded-xl border border-border bg-card px-4 py-4 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-center md:gap-5">
        <div className="shrink-0 md:w-44">
          {showDate ? (
            <p className="body-sm-medium text-foreground">{dateLabel}</p>
          ) : null}
          <p className="body-sm-regular text-muted-foreground">
            {timeLabel}
          </p>
          {showDate ? (
            <p className="body-xs-regular text-muted-foreground">
              {timeZoneLabel}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <h3 className="body-sm-medium break-words text-foreground">
            {title}
          </h3>

          <p className="body-sm-regular break-words text-muted-foreground">
            {roomLabel}
          </p>

          {recordingsCount > 0 ? (
            <p className="body-xs-regular mt-1 inline-flex items-center gap-1.5 text-muted-foreground">
              <Video aria-hidden="true" className="size-3.5 shrink-0" />
              {recordingsCount}{" "}
              {recordingsCount === 1 ? "recording" : "recordings"}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <ScheduledSessionStateBadge state={session.state} />

        <Button
          type="button"
          variant="outline"
          size="40"
          aria-label={`View details for session on ${dateLabel} ${timeLabel}`}
          onClick={() => onOpenDetails(session)}
          className="w-auto! text-muted-foreground!"
        >
          Details
        </Button>
      </div>
    </li>
  );
}
