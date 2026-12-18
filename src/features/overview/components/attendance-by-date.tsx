"use client";

import { CalendarDays, Phone } from "lucide-react";

import {
  OverviewCard,
  OverviewCardHeader,
} from "@/features/overview/components/overview-card";

import {
  ATTENDANCE_RECORDS,
  AVATAR_COLORS,
  type AttendancePeriod,
  type AttendanceRecord,
  type OverviewTeam,
} from "@/features/overview/data/overview-mock-data";

import { cn } from "@/lib/utils";

interface AttendanceByDateProps {
  period: AttendancePeriod;
  onPeriodChange: (period: AttendancePeriod) => void;
  selectedDate: string;
  onDateChange: (date: string) => void;
  selectedTeam: OverviewTeam;
}

function AttendanceRecordCard({ record }: { record: AttendanceRecord }) {
  return (
    <article className="min-w-0 rounded-xl border border-border p-3">
      <div className="mb-2 flex items-center justify-between rounded-md bg-muted px-3 py-2">
        <span
          className={cn(
            "text-sm font-semibold",
            record.status === "Late" ? "text-amber-700" : "text-red-600",
          )}
        >
          {record.status}
        </span>

        <span className="text-[10px] font-semibold text-muted-foreground">
          Mobile
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={cn(
              "inline-flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold",
              AVATAR_COLORS[record.tone],
            )}
          >
            {record.initials}
          </span>

          <span className="truncate text-xs font-medium">{record.name}</span>
        </div>

        <a
          href={`tel:${record.phone.replaceAll(" ", "")}`}
          className="flex items-center gap-1 text-xs font-medium text-violet-700 hover:underline"
        >
          <Phone className="size-3.5" />
          {record.phone}
        </a>
      </div>
    </article>
  );
}

export function AttendanceByDate({
  period,
  onPeriodChange,
  selectedDate,
  onDateChange,
  selectedTeam,
}: AttendanceByDateProps) {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${selectedDate}T12:00:00`));

  const records = ATTENDANCE_RECORDS[period].filter(
    (record) => selectedTeam === "All teams" || record.team === selectedTeam,
  );

  return (
    <OverviewCard>
      <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div>
          <OverviewCardHeader title="Attendance by date" />

          <p className="-mt-3 text-xs text-muted-foreground">{formattedDate}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-muted p-1">
            {(["Today", "Yesterday"] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={period === item}
                onClick={() => onPeriodChange(item)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  period === item
                    ? "bg-violet-100 text-violet-800 shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item}
              </button>
            ))}
          </div>

          <label className="relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-cyan-700 px-3 text-sm text-cyan-800 hover:bg-cyan-50">
            <CalendarDays className="size-4" />

            <span>Pick a date</span>

            <input
              type="date"
              value={selectedDate}
              onChange={(event) => onDateChange(event.target.value)}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
              aria-label="Select attendance date"
            />
          </label>
        </div>
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        {records.length > 0 ? (
          records.map((record) => (
            <AttendanceRecordCard
              key={`${record.name}-${record.status}`}
              record={record}
            />
          ))
        ) : (
          <p className="col-span-full rounded-xl bg-muted p-6 text-center text-sm text-muted-foreground">
            No attendance exceptions for this team.
          </p>
        )}
      </div>

      <p className="mt-3 text-[10px] text-muted-foreground">
        Sample phone numbers shown. Attendance records are demonstration data.
      </p>
    </OverviewCard>
  );
}
