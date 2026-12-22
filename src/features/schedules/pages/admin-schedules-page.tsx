"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { CreateScheduleDialog } from "@/features/schedules/components/create-schedule-dialog";
import { SchedulePageHeader } from "@/components/shared/schedule-page-header";
import { ScheduleWeekGrid } from "@/features/schedules/components/schedule-week-grid";
import {
  ADMIN_SCHEDULE_EVENTS,
  SCHEDULE_TIMEZONE_LABEL,
  SCHEDULE_TODAY_KEY,
  SCHEDULE_WEEK_THIS,
  filterScheduleEvents,
  type ScheduleAudienceFilterValue,
} from "@/features/schedules/data/schedule-mock";
import { cn } from "@/lib/utils";
import { ScheduleAudienceFilter } from "../components/schedule-audience-filter";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface AdminSchedulesPageProps {
  canManage: boolean;
}

export function AdminSchedulesPage({ canManage }: AdminSchedulesPageProps) {
  const [audience, setAudience] =
    useState<ScheduleAudienceFilterValue>("everyone");

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const events = filterScheduleEvents(ADMIN_SCHEDULE_EVENTS, audience);

  function openCreateDialog() {
    setDemoNotice(null);
    setIsCreateOpen(true);
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <SchedulePageHeader
        title="Schedules"
        description={`Recurring weekly sessions in ${SCHEDULE_TIMEZONE_LABEL}. Changes apply forward; past reports keep their 
        original policy.`}
      />

      <p
        role="note"
        className="body-xs-regular rounded-lg border border-amber-500/30 bg-amber-500/5 px-3.5 py-2.5 text-muted-foreground"
      >
        Demo preview — schedules and exceptions in this session are static mock
        data. No server changes are made.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <ScheduleAudienceFilter value={audience} onChange={setAudience} />

        {canManage ? (
          <button
            type="button"
            onClick={openCreateDialog}
            className={cn(
              "button-primary body-sm-medium inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-4 transition",
              FOCUS_RING_CLASSES,
            )}
          >
            <Plus aria-hidden="true" className="size-4" strokeWidth={2} />
            New schedule
          </button>
        ) : null}
      </div>

      {demoNotice ? (
        <p
          role="status"
          className="body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
        >
          {demoNotice}
        </p>
      ) : null}

      <ScheduleWeekGrid
        ariaLabel="Organization weekly schedule"
        days={SCHEDULE_WEEK_THIS}
        events={events}
        showGrace
        todayKey={SCHEDULE_TODAY_KEY}
      />

      {isCreateOpen ? (
        <CreateScheduleDialog
          onClose={() => setIsCreateOpen(false)}
          onSubmitted={() => {
            setIsCreateOpen(false);
            setDemoNotice(
              "Demo only: the schedule passed validation but was not created. No backend is connected.",
            );
          }}
        />
      ) : null}
    </div>
  );
}
