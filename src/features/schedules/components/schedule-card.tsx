"use client";

import { CalendarDays, Pencil, Trash2, User, Users } from "lucide-react";

import type { ScheduleRecord } from "@/features/schedules/api/schedules-api";
import {
  SCHEDULE_KIND_LABELS,
  formatScheduleDateRange,
  formatScheduleDays,
  formatSchedulePolicySummary,
  formatScheduleTimeRange,
  formatScheduleTimeZoneLabel,
  formatTimeValue,
  getScheduleRoomLabel,
  getScheduleTarget,
  getScheduleTimeZone,
} from "@/features/schedules/lib/schedule-display";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface ScheduleCardProps {
  schedule: ScheduleRecord;
  fallbackTimeZone: string | null;
  canManage: boolean;
  onEdit: (schedule: ScheduleRecord) => void;
  onDelete: (schedule: ScheduleRecord) => void;
}

export function ScheduleCard({
  schedule,
  fallbackTimeZone,
  canManage,
  onEdit,
  onDelete,
}: ScheduleCardProps) {
  const name = schedule.name.trim().length > 0 ? schedule.name.trim() : "Untitled schedule";
  const target = getScheduleTarget(schedule);
  const timeZone = getScheduleTimeZone(schedule.timezone, fallbackTimeZone);
  const breaksLabel =
    schedule.breaks.length > 0
      ? schedule.breaks
          .map(
            (item) =>
              `${formatTimeValue(item.start)} – ${formatTimeValue(item.end)}`,
          )
          .join(", ")
      : null;

  return (
    <article className="flex min-w-0 flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:p-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="body-md-medium min-w-0 font-semibold break-words text-foreground">
              {name}
            </h3>

            <span className="body-xs-medium inline-flex w-fit shrink-0 items-center rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-muted-foreground">
              {SCHEDULE_KIND_LABELS[schedule.kind]}
            </span>
          </div>

          <p className="body-xs-regular mt-1 inline-flex items-center gap-1.5 text-muted-foreground">
            {target.kind === "team" ? (
              <Users aria-hidden="true" className="size-3.5 shrink-0" />
            ) : (
              <User aria-hidden="true" className="size-3.5 shrink-0" />
            )}
            <span>
              {target.kind === "team"
                ? `Team · ${target.label}`
                : target.kind === "member"
                  ? `Member · ${target.label}`
                  : target.label}
            </span>
          </p>
        </div>

        {canManage ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(schedule)}
              aria-label={`Edit schedule ${name}`}
              className={cn(
                "body-sm-medium inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-card px-3.5 text-foreground transition-colors hover:bg-muted dark:border-border",
                FOCUS_RING_CLASSES,
              )}
            >
              <Pencil aria-hidden="true" className="size-3.5" />
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(schedule)}
              aria-label={`Delete schedule ${name}`}
              className={cn(
                "body-sm-medium inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-destructive/30 bg-destructive/5 px-3.5 text-destructive transition-colors hover:bg-destructive/10",
                FOCUS_RING_CLASSES,
              )}
            >
              <Trash2 aria-hidden="true" className="size-3.5" />
              Delete
            </button>
          </div>
        ) : null}
      </header>

      <dl className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-muted/50 px-3 py-2.5">
          <dt className="body-xs-regular inline-flex items-center gap-1.5 text-muted-foreground">
            <CalendarDays aria-hidden="true" className="size-3.5" />
            Days
          </dt>
          <dd className="body-sm-medium mt-0.5 break-words text-foreground">
            {schedule.kind === "weekly"
              ? formatScheduleDays(schedule.days)
              : "One-off session"}
          </dd>
        </div>

        <div className="rounded-xl bg-muted/50 px-3 py-2.5">
          <dt className="body-xs-regular text-muted-foreground">Time</dt>
          <dd className="body-sm-medium mt-0.5 break-words text-foreground">
            {formatScheduleTimeRange(schedule.start_time, schedule.end_time)}
            <span className="body-xs-regular block text-muted-foreground">
              {formatScheduleTimeZoneLabel(schedule.timezone, fallbackTimeZone)}
            </span>
          </dd>
        </div>

        <div className="rounded-xl bg-muted/50 px-3 py-2.5">
          <dt className="body-xs-regular text-muted-foreground">
            Active dates
          </dt>
          <dd className="body-sm-medium mt-0.5 break-words text-foreground">
            {formatScheduleDateRange(schedule)}
          </dd>
        </div>

        <div className="rounded-xl bg-muted/50 px-3 py-2.5">
          <dt className="body-xs-regular text-muted-foreground">Room</dt>
          <dd className="body-sm-medium mt-0.5 break-words text-foreground">
            {getScheduleRoomLabel(schedule)}
          </dd>
        </div>
      </dl>

      <div className="flex flex-col gap-1.5">
        <p className="body-xs-regular text-muted-foreground">
          {formatSchedulePolicySummary(schedule)}
          {timeZone ? ` · ${timeZone}` : ""}
        </p>

        {breaksLabel ? (
          <p className="body-xs-regular text-muted-foreground">
            Breaks: {breaksLabel}
          </p>
        ) : null}
      </div>
    </article>
  );
}
