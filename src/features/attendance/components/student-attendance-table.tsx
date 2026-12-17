// src/features/attendance/components/student-attendance-table.tsx
"use client";

import { AttendanceStatusBadge } from "@/features/attendance/components/attendance-status-badge";
import {
  formatMinutesAsDuration,
  type StudentAttendanceRow,
} from "@/features/attendance/data/attendance-mock";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const HEADER_CELL_CLASSES =
  "body-xs-medium bg-muted px-4 py-3 text-left font-medium text-muted-foreground first:rounded-l-lg last:rounded-r-lg";

const OUTLINE_BUTTON_CLASSES =
  "body-sm-regular inline-flex h-9 min-w-[136px] shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-transparent px-4 text-slate-500 transition-colors hover:border-slate-400 hover:text-foreground";

interface StudentAttendanceTableProps {
  rows: readonly StudentAttendanceRow[];
  onRequestEdit: (row: StudentAttendanceRow) => void;
}

export function StudentAttendanceTable({
  rows,
  onRequestEdit,
}: StudentAttendanceTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-215 border-collapse text-left">
        <caption className="sr-only">
          Frontend cohort attendance for today
        </caption>

        <thead>
          <tr>
            <th scope="col" className={HEADER_CELL_CLASSES}>
              Student
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Schedule
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              First join
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Lateness
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Connected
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
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-border last:border-b-0">
              <td className="px-4 py-4 align-middle">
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
                      Student
                    </p>
                  </div>
                </div>
              </td>

              <td className="body-sm-regular px-4 py-4 align-middle whitespace-nowrap text-foreground">
                {row.scheduleLabel}
              </td>

              <td className="body-sm-regular px-4 py-4 align-middle whitespace-nowrap tabular-nums text-slate-700">
                {row.firstJoinLabel ?? "—"}
              </td>

              <td className="body-sm-regular px-4 py-4 align-middle whitespace-nowrap tabular-nums">
                {row.countedLatenessMin === null ? (
                  <span className="text-slate-700">—</span>
                ) : row.countedLatenessMin > 0 ? (
                  <span className="font-medium text-[#B45309]">
                    {row.countedLatenessMin} min
                  </span>
                ) : (
                  <span className="text-slate-700">0</span>
                )}
              </td>

              <td className="body-sm-regular px-4 py-4 align-middle whitespace-nowrap tabular-nums text-slate-700">
                {row.connectedMin === null
                  ? "—"
                  : formatMinutesAsDuration(row.connectedMin)}
              </td>

              <td className="px-4 py-4 align-middle whitespace-nowrap">
                <AttendanceStatusBadge status={row.status} />
              </td>

              <td className="px-4 py-4 align-middle whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onRequestEdit(row)}
                  aria-label={`Request an edit for ${row.name}`}
                  className={cn(OUTLINE_BUTTON_CLASSES, FOCUS_RING_CLASSES)}
                >
                  Request edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
