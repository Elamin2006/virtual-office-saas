"use client";

import { AttendanceProgressBar } from "@/features/attendance/components/attendance-progress-bar";
import { AttendanceStatusBadge } from "@/features/attendance/components/attendance-status-badge";
import {
  formatMinutesAsDuration,
  type AttendanceRow,
} from "@/features/attendance/data/attendance-mock";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const HEADER_CELL_CLASSES =
  "body-xs-medium bg-[#F7F9FE] px-4 py-3 text-left font-medium text-muted-foreground first:rounded-l-xl last:rounded-r-xl";

const ROW_CELL_CLASSES =
  "bg-[#F7F9FE] px-4 py-3.5 align-middle transition-colors group-hover:bg-[#F1F5FC] first:rounded-l-xl last:rounded-r-xl";

const OUTLINE_BUTTON_CLASSES =
  "body-sm-regular inline-flex h-9 min-w-[88px] shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-transparent px-4 text-slate-500 transition-colors hover:border-slate-400 hover:text-foreground";

interface AttendanceTableProps {
  rows: readonly AttendanceRow[];
  canAdjust: boolean;
  onAdjust: (row: AttendanceRow) => void;
  onResetFilters: () => void;
}

export function AttendanceTable({
  rows,
  canAdjust,
  onAdjust,
  onResetFilters,
}: AttendanceTableProps) {
  const columnCount = canAdjust ? 9 : 8;

  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-270 border-separate border-spacing-x-0 border-spacing-y-2 text-left">
        <caption className="sr-only">Today&rsquo;s attendance records</caption>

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

            <th scope="col" className={cn(HEADER_CELL_CLASSES, "w-[104px]")}>
              Counted lateness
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

            {canAdjust ? (
              <th scope="col" className={HEADER_CELL_CLASSES}>
                <span className="sr-only">Actions</span>
              </th>
            ) : null}
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columnCount} className="px-4 py-10 text-center">
                <p className="body-sm-medium text-foreground">
                  No attendance records to show.
                </p>

                <p className="body-xs-regular mt-1 text-muted-foreground">
                  Try a different date or clear the filters.
                </p>

                <button
                  type="button"
                  onClick={onResetFilters}
                  className={cn(
                    OUTLINE_BUTTON_CLASSES,
                    "mt-4",
                    FOCUS_RING_CLASSES,
                  )}
                >
                  Reset filters
                </button>
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id} className="group">
                <td className={ROW_CELL_CLASSES}>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "body-xs-medium flex size-9 shrink-0 items-center justify-center rounded-full text-white",
                        row.avatarClassName,
                      )}
                    >
                      {row.initials}
                    </span>

                    <div className="min-w-0">
                      <p className="body-sm-medium truncate font-semibold text-foreground">
                        {row.name}
                      </p>

                      <p className="body-xs-regular text-muted-foreground">
                        {row.role}
                      </p>
                    </div>
                  </div>
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular whitespace-nowrap text-slate-600",
                  )}
                >
                  {row.team}
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular whitespace-nowrap text-muted-foreground",
                  )}
                >
                  {row.scheduledRangeLabel}
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular whitespace-nowrap tabular-nums text-slate-600",
                  )}
                >
                  {row.firstJoinLabel ?? "—"}
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular tabular-nums",
                  )}
                >
                  <span
                    className={
                      row.countedLatenessMin > 0
                        ? "font-medium text-[#B45309]"
                        : "text-slate-600"
                    }
                  >
                    {row.countedLatenessMin}
                    <span className="sr-only"> minutes</span>
                  </span>
                </td>

                <td className={cn(ROW_CELL_CLASSES, "min-w-[150px]")}>
                  {row.connectedMin === null ? (
                    <span className="body-sm-regular text-slate-600">—</span>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      <span className="body-sm-medium tabular-nums text-foreground">
                        {formatMinutesAsDuration(row.connectedMin)}
                      </span>

                      <AttendanceProgressBar
                        value={row.connectedMin}
                        max={row.scheduledMinutes}
                        label={`Connected time for ${row.name}`}
                      />
                    </div>
                  )}
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular tabular-nums text-slate-600",
                  )}
                >
                  {row.disconnects}
                </td>

                <td className={cn(ROW_CELL_CLASSES, "whitespace-nowrap")}>
                  <AttendanceStatusBadge status={row.status} />
                </td>

                {canAdjust ? (
                  <td className={cn(ROW_CELL_CLASSES, "whitespace-nowrap")}>
                    <button
                      type="button"
                      onClick={() => onAdjust(row)}
                      aria-label={`Adjust attendance for ${row.name}`}
                      className={cn(OUTLINE_BUTTON_CLASSES, FOCUS_RING_CLASSES)}
                    >
                      Adjust
                    </button>
                  </td>
                ) : null}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
