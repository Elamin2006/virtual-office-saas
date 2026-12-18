"use client";

import { useState } from "react";

import { SchedulePageHeader } from "@/features/schedules/components/schedule-page-header";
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

      <ScheduleWeekGrid
        ariaLabel="My weekly schedule"
        days={days}
        events={STUDENT_SCHEDULE_EVENTS}
        todayKey={week === "this" ? SCHEDULE_TODAY_KEY : undefined}
      />
    </div>
  );
}
