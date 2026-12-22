"use client";

import { useState } from "react";

import { AttendanceAdjustDialog } from "@/features/attendance/components/attendance-adjust-dialog";
import { AttendanceFilters } from "@/features/attendance/components/attendance-filters";
import { AttendanceOverviewCards } from "@/features/attendance/components/attendance-overview-cards";
import { AttendancePageHeader } from "@/features/attendance/components/attendance-page-header";
import { AttendanceTable } from "@/features/attendance/components/attendance-table";
import {
  ATTENDANCE_ALL_VALUE,
  ATTENDANCE_DEFAULT_DATE,
  countAttendanceByStatus,
  TODAYS_ATTENDANCE_ROWS,
  type AttendanceRow,
} from "@/features/attendance/data/attendance-mock";
import { exportAttendanceToExcel } from "@/features/attendance/utils/attendance-export";
import { DemoDataBadge } from "@/features/dashboard/components/demo-data-badge";

const NO_ROWS: readonly AttendanceRow[] = [];

interface AttendanceDemoPageProps {
  canAdjust: boolean;
}

export function AttendanceDemoPage({ canAdjust }: AttendanceDemoPageProps) {
  const [date, setDate] = useState<string>(ATTENDANCE_DEFAULT_DATE);
  const [team, setTeam] = useState<string>(ATTENDANCE_ALL_VALUE);
  const [role, setRole] = useState<string>(ATTENDANCE_ALL_VALUE);
  const [status, setStatus] = useState<string>(ATTENDANCE_ALL_VALUE);
  const [adjustTarget, setAdjustTarget] = useState<AttendanceRow | null>(null);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const dateRows =
    date === ATTENDANCE_DEFAULT_DATE ? TODAYS_ATTENDANCE_ROWS : NO_ROWS;
  const statusCounts = countAttendanceByStatus(dateRows);

  const filteredRows = dateRows.filter((row) => {
    if (team !== ATTENDANCE_ALL_VALUE && row.team !== team) return false;
    if (role !== ATTENDANCE_ALL_VALUE && row.role !== role) return false;
    if (status !== ATTENDANCE_ALL_VALUE && row.status !== status) return false;
    return true;
  });

  async function handleExport() {
    try {
      await exportAttendanceToExcel(filteredRows);
      setDemoNotice(
        `Exported ${filteredRows.length} demo attendance records to Excel.`,
      );
    } catch {
      setDemoNotice(
        "The Excel export could not be generated. Please try again.",
      );
    }
  }

  function resetFilters() {
    setTeam(ATTENDANCE_ALL_VALUE);
    setRole(ATTENDANCE_ALL_VALUE);
    setStatus(ATTENDANCE_ALL_VALUE);
  }

  function openAdjustDialog(row: AttendanceRow) {
    setDemoNotice(null);
    setAdjustTarget(row);
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex flex-col gap-2">
        <DemoDataBadge className="w-fit" />
        <AttendancePageHeader
          title="Today’s attendance"
          description="Statuses are final only after each session and its verification window end. Static demonstration data shown."
          onExport={() => void handleExport()}
          exportDisabled={filteredRows.length === 0}
        />
      </div>

      {demoNotice ? (
        <p
          role="status"
          className="body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
        >
          {demoNotice}
        </p>
      ) : null}

      <AttendanceOverviewCards counts={statusCounts} />

      <section
        aria-label="Attendance records"
        className="rounded-2xl border border-border bg-card p-4 sm:p-5"
      >
        <AttendanceFilters
          date={date}
          team={team}
          role={role}
          status={status}
          onDateChange={setDate}
          onTeamChange={setTeam}
          onRoleChange={setRole}
          onStatusChange={setStatus}
        />
        <AttendanceTable
          rows={filteredRows}
          canAdjust={canAdjust}
          onAdjust={openAdjustDialog}
          onResetFilters={resetFilters}
        />
      </section>

      {adjustTarget ? (
        <AttendanceAdjustDialog
          key={adjustTarget.id}
          row={adjustTarget}
          onClose={() => setAdjustTarget(null)}
          onSubmitted={(row) => {
            setAdjustTarget(null);
            setDemoNotice(
              `Demo only: the adjustment for ${row.name} passed validation but was not saved. No backend is connected.`,
            );
          }}
        />
      ) : null}
    </div>
  );
}
