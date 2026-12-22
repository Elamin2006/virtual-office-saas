"use client";

import { useState } from "react";

import { AttendanceEditRequestDialog } from "@/features/attendance/components/attendance-edit-request-dialog";
import { AttendancePageHeader } from "@/features/attendance/components/attendance-page-header";
import { StudentAttendanceSummaryCards } from "@/features/attendance/components/student-attendance-summary-cards";
import { StudentAttendanceTable } from "@/features/attendance/components/student-attendance-table";
import {
  STUDENT_ATTENDANCE_ROWS,
  STUDENT_ATTENDANCE_SUMMARY,
  type StudentAttendanceRow,
} from "@/features/attendance/data/attendance-mock";
import { exportStudentAttendanceToExcel } from "@/features/attendance/utils/attendance-export";
import { DemoDataBadge } from "@/features/dashboard/components/demo-data-badge";

export function StudentAttendanceDemoPage() {
  const [editTarget, setEditTarget] = useState<StudentAttendanceRow | null>(
    null,
  );
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  function openEditRequestDialog(row: StudentAttendanceRow) {
    setDemoNotice(null);
    setEditTarget(row);
  }

  async function handleExport() {
    try {
      await exportStudentAttendanceToExcel(STUDENT_ATTENDANCE_ROWS);
      setDemoNotice(
        `Exported ${STUDENT_ATTENDANCE_ROWS.length} demo student attendance records to Excel.`,
      );
    } catch {
      setDemoNotice(
        "The Excel export could not be generated. Please try again.",
      );
    }
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex flex-col gap-2">
        <DemoDataBadge className="w-fit" />
        <AttendancePageHeader
          title="Students’ attendance"
          description="Frontend cohort, today. Admins make changes; you can request one with a reason. Static demonstration data shown."
          onExport={() => void handleExport()}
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

      <StudentAttendanceSummaryCards summary={STUDENT_ATTENDANCE_SUMMARY} />

      <section
        aria-label="Student attendance records"
        className="rounded-2xl border border-border bg-card p-4 sm:p-5"
      >
        <StudentAttendanceTable
          rows={STUDENT_ATTENDANCE_ROWS}
          onRequestEdit={openEditRequestDialog}
        />
      </section>

      {editTarget ? (
        <AttendanceEditRequestDialog
          key={editTarget.id}
          row={editTarget}
          onClose={() => setEditTarget(null)}
          onSubmitted={(row) => {
            setEditTarget(null);
            setDemoNotice(
              `Demo only: the edit request for ${row.name} passed validation but was not sent. No backend is connected.`,
            );
          }}
        />
      ) : null}
    </div>
  );
}
