"use client";

import { Eye, FileEdit, MessageSquarePlus } from "lucide-react";

import { AttendanceProgressBar } from "@/features/attendance/components/attendance-progress-bar";
import { LiveAttendanceStatusBadge } from "@/features/attendance/components/live-attendance-status-badge";
import {
  formatAttendanceDurationSeconds,
  formatAttendanceLateSeconds,
  formatAttendanceScheduledWindow,
  formatAttendanceSessionLengthMinutes,
  formatAttendanceTimeOnly,
  getAttendanceMemberAvatarClass,
  getAttendanceMemberInitials,
  getAttendanceMemberName,
  getAttendanceMemberRoleLabel,
  getAttendanceTeamLabel,
  getAttendanceTimeZone,
} from "@/features/attendance/lib/attendance-display";
import type { AttendanceSessionRecord } from "@/features/attendance/types/attendance.types";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const HEADER_CELL_CLASSES =
  "body-xs-medium bg-muted/70 px-4 py-3 text-left font-medium text-muted-foreground first:rounded-l-xl last:rounded-r-xl";

const ROW_CELL_CLASSES =
  "bg-muted/35 px-4 py-3.5 align-middle transition-colors group-hover:bg-muted/60 first:rounded-l-xl last:rounded-r-xl";

const ACTION_BUTTON_CLASSES =
  "body-xs-medium inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3 text-foreground transition-colors hover:bg-muted";

interface LiveAttendanceTableProps {
  records: readonly AttendanceSessionRecord[];
  fallbackTimeZone: string | null;
  canCorrect: boolean;
  canRequestReview: boolean;
  onViewDetails: (record: AttendanceSessionRecord) => void;
  onCorrect: (record: AttendanceSessionRecord) => void;
  onRequestReview: (record: AttendanceSessionRecord) => void;
}

export function LiveAttendanceTable({
  records,
  fallbackTimeZone,
  canCorrect,
  canRequestReview,
  onViewDetails,
  onCorrect,
  onRequestReview,
}: LiveAttendanceTableProps) {
  if (records.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center">
        <p className="body-md-medium font-semibold text-foreground">
          No attendance records returned
        </p>

        <p className="body-sm-regular mt-1 text-muted-foreground">
          Attendance records appear here once sessions have been evaluated by
          the backend. Scheduled sessions alone do not create attendance records.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[980px] border-separate border-spacing-x-0 border-spacing-y-2 text-left">
        <caption className="sr-only">Attendance records</caption>

        <thead>
          <tr>
            <th scope="col" className={HEADER_CELL_CLASSES}>
              Member
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Team
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Scheduled
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              First join
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Counted late
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Connected
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Disconnects
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Status
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {records.map((record) => {
            const memberName = getAttendanceMemberName(record);
            const roleLabel = getAttendanceMemberRoleLabel(record);
            const teamLabel = getAttendanceTeamLabel(record);
            const timeZone = getAttendanceTimeZone(record, fallbackTimeZone);
            const window = formatAttendanceScheduledWindow(
              record,
              fallbackTimeZone,
            );
            const scheduledMinutes = formatAttendanceSessionLengthMinutes(record);
            const connectedMinutes =
              record.connected_seconds !== null
                ? Math.floor(record.connected_seconds / 60)
                : null;
            const lateSeconds = record.counted_late_seconds;

            return (
              <tr key={record.id} className="group">
                <td className={ROW_CELL_CLASSES}>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "body-xs-medium flex size-9 shrink-0 items-center justify-center rounded-full text-white",
                        getAttendanceMemberAvatarClass(record),
                      )}
                    >
                      {getAttendanceMemberInitials(record)}
                    </span>

                    <div className="min-w-0">
                      <p className="body-sm-medium truncate font-semibold text-foreground">
                        {memberName}
                      </p>

                      <p className="body-xs-regular text-muted-foreground">
                        {roleLabel}
                      </p>
                    </div>
                  </div>
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular whitespace-nowrap text-muted-foreground",
                  )}
                >
                  {teamLabel}
                </td>

                <td className={cn(ROW_CELL_CLASSES, "whitespace-nowrap")}>
                  <p className="body-sm-medium text-foreground">
                    {window.dateLabel}
                  </p>

                  <p className="body-xs-regular text-muted-foreground">
                    {window.rangeLabel}
                  </p>
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular whitespace-nowrap tabular-nums text-foreground",
                  )}
                >
                  {formatAttendanceTimeOnly(record.first_join_at, timeZone)}
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular whitespace-nowrap tabular-nums",
                  )}
                >
                  <span
                    className={
                      lateSeconds !== null && lateSeconds > 0
                        ? "font-medium text-amber-700 dark:text-amber-300"
                        : "text-muted-foreground"
                    }
                  >
                    {formatAttendanceLateSeconds(lateSeconds)}
                  </span>
                </td>

                <td className={cn(ROW_CELL_CLASSES, "min-w-[140px]")}>
                  {record.connected_seconds === null ? (
                    <span className="body-sm-regular text-muted-foreground">
                      —
                    </span>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      <span className="body-sm-medium tabular-nums text-foreground">
                        {formatAttendanceDurationSeconds(
                          record.connected_seconds,
                        )}
                      </span>

                      {scheduledMinutes !== null && connectedMinutes !== null ? (
                        <AttendanceProgressBar
                          value={connectedMinutes}
                          max={scheduledMinutes}
                          label={`Confirmed connected time for ${memberName}`}
                        />
                      ) : null}
                    </div>
                  )}
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular tabular-nums text-muted-foreground",
                  )}
                >
                  {record.disconnect_count ?? "—"}
                </td>

                <td className={cn(ROW_CELL_CLASSES, "whitespace-nowrap")}>
                  <div className="flex flex-col items-start gap-1">
                    <LiveAttendanceStatusBadge status={record.status} />

                    {record.corrected ? (
                      <span className="body-xs-regular text-muted-foreground">
                        Manually corrected
                      </span>
                    ) : null}
                  </div>
                </td>

                <td className={cn(ROW_CELL_CLASSES, "whitespace-nowrap")}>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onViewDetails(record)}
                      aria-label={`View attendance details for ${memberName}`}
                      className={cn(ACTION_BUTTON_CLASSES, FOCUS_RING_CLASSES)}
                    >
                      <Eye aria-hidden="true" className="size-3.5" />
                      Details
                    </button>

                    {canCorrect ? (
                      <button
                        type="button"
                        onClick={() => onCorrect(record)}
                        aria-label={`Correct attendance for ${memberName}`}
                        className={cn(ACTION_BUTTON_CLASSES, FOCUS_RING_CLASSES)}
                      >
                        <FileEdit aria-hidden="true" className="size-3.5" />
                        Correct
                      </button>
                    ) : canRequestReview ? (
                      <button
                        type="button"
                        onClick={() => onRequestReview(record)}
                        aria-label={`Request review for ${memberName}`}
                        className={cn(ACTION_BUTTON_CLASSES, FOCUS_RING_CLASSES)}
                      >
                        <MessageSquarePlus
                          aria-hidden="true"
                          className="size-3.5"
                        />
                        Request review
                      </button>
                    ) : null}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
