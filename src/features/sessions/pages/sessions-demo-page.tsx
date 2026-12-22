"use client";

import { useState } from "react";

import { SchedulePageHeader } from "@/components/shared/schedule-page-header";
import { SessionsList } from "@/features/sessions/components/sessions-list";
import { SessionsRangeToggle } from "@/features/sessions/components/sessions-range-toggle";
import {
  SESSIONS_BY_RANGE,
  SESSIONS_RANGE_META,
  type SessionItem,
  type SessionsRangeValue,
} from "@/features/sessions/data/sessions-mock";

export function SessionsDemoPage() {
  const [range, setRange] = useState<SessionsRangeValue>("this-week");
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const rangeMeta = SESSIONS_RANGE_META[range];
  const sessions = SESSIONS_BY_RANGE[range];

  function handleRangeChange(nextRange: SessionsRangeValue) {
    setRange(nextRange);
    setDemoNotice(null);
  }

  function handleOpenRecording(session: SessionItem) {
    setDemoNotice(
      `Demo only: the recording for "${session.title}" (${session.dayLabel}) was not opened. No recording storage is connected.`,
    );
  }

  function handleJoin(session: SessionItem) {
    setDemoNotice(
      `Demo only: "${session.title}" (${session.dayLabel}) was not started. No session was joined and no attendance was recorded.`,
    );
  }

  function handleOpenDetails(session: SessionItem) {
    setDemoNotice(
      `Demo only: details for "${session.title}" (${session.dayLabel}) are not available yet.`,
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <SchedulePageHeader
        title="My sessions"
        description={rangeMeta.description}
        actions={
          <SessionsRangeToggle value={range} onChange={handleRangeChange} />
        }
      />

      <p
        role="note"
        className="body-xs-regular rounded-lg border border-amber-500/30 bg-amber-500/5 px-3.5 py-2.5 text-muted-foreground"
      >
        Demo preview — sessions, attendance, and recordings in this session are
        static mock data. No server changes are made.
      </p>

      {demoNotice ? (
        <p
          role="status"
          className="body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
        >
          {demoNotice}
        </p>
      ) : null}

      <SessionsList
        sessions={sessions}
        ariaLabel={`${rangeMeta.label} sessions`}
        onOpenRecording={handleOpenRecording}
        onJoin={handleJoin}
        onOpenDetails={handleOpenDetails}
      />
    </div>
  );
}
