"use client";

import { useState } from "react";

import { SchedulePageHeader } from "@/components/shared/schedule-page-header";
import { ScheduleWeekGrid } from "@/features/schedules/components/schedule-week-grid";
import {
  ScheduleWeekToggle,
  type ScheduleWeekValue,
} from "@/features/schedules/components/schedule-week-toggle";
import {
  SCHEDULE_TIMEZONE_LABEL,
  SCHEDULE_TODAY_KEY,
  SCHEDULE_WEEK_NEXT,
  SCHEDULE_WEEK_THIS,
  STUDENT_SCHEDULE_EVENTS,
} from "@/features/schedules/data/schedule-mock";

export function StudentSchedulePage() {
  const [week, setWeek] = useState<ScheduleWeekValue>("this");

  const days = week === "this" ? SCHEDULE_WEEK_THIS : SCHEDULE_WEEK_NEXT;

  return (
    <div className="flex w-full flex-col gap-5">
      <SchedulePageHeader
        title="My schedule"
        description={`Your weekly times in ${SCHEDULE_TIMEZONE_LABEL} time. You’ll get a notification if anything changes.`}
        actions={<ScheduleWeekToggle value={week} onChange={setWeek} />}
      />

      <p
        role="note"
        className="body-xs-regular rounded-lg border border-amber-500/30 bg-amber-500/5 px-3.5 py-2.5 text-muted-foreground"
      >
        Demo preview — schedule times in this session are static mock data.
      </p>

      <ScheduleWeekGrid
        ariaLabel="My weekly schedule"
        days={days}
        events={STUDENT_SCHEDULE_EVENTS}
        todayKey={week === "this" ? SCHEDULE_TODAY_KEY : undefined}
      />
    </div>
  );
}
