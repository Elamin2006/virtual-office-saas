import type {
  AttendanceRow,
  StudentAttendanceRow,
} from "@/features/attendance/data/attendance-mock";
import { ATTENDANCE_STATUS_META } from "@/features/attendance/data/attendance-mock";
import { exportToExcel } from "@/lib/exports/export-to-excel";

interface AttendanceExportRow {
  member: string;
  role: string;
  team: string;
  scheduledTime: string;
  firstJoin: string;
  latenessMinutes: number;
  connectedMinutes: number | string;
  disconnects: number;
  status: string;
}

interface StudentAttendanceExportRow {
  student: string;
  schedule: string;
  firstJoin: string;
  latenessMinutes: number | string;
  connectedMinutes: number | string;
  status: string;
}

export function exportAttendanceToExcel(
  attendanceRows: readonly AttendanceRow[],
): Promise<void> {
  const rows: AttendanceExportRow[] = attendanceRows.map((row) => ({
    member: row.name,
    role: row.role,
    team: row.team,
    scheduledTime: row.scheduledRangeLabel,
    firstJoin: row.firstJoinLabel ?? "Not joined",
    latenessMinutes: row.countedLatenessMin,
    connectedMinutes: row.connectedMin ?? "—",
    disconnects: row.disconnects,
    status: ATTENDANCE_STATUS_META[row.status].label,
  }));

  return exportToExcel({
    filename: "cirvo-attendance",
    sheetName: "Attendance",
    title: "Cirvo — Attendance Records",
    columns: [
      { header: "Member", key: "member", width: 24 },
      { header: "Role", key: "role", width: 14 },
      { header: "Team", key: "team", width: 16 },
      { header: "Scheduled", key: "scheduledTime", width: 24 },
      { header: "First join", key: "firstJoin", width: 18 },
      { header: "Lateness (minutes)", key: "latenessMinutes", width: 20 },
      { header: "Connected (minutes)", key: "connectedMinutes", width: 22 },
      { header: "Disconnects", key: "disconnects", width: 14 },
      { header: "Status", key: "status", width: 18 },
    ],
    rows,
  });
}

export function exportStudentAttendanceToExcel(
  attendanceRows: readonly StudentAttendanceRow[],
): Promise<void> {
  const rows: StudentAttendanceExportRow[] = attendanceRows.map((row) => ({
    student: row.name,
    schedule: row.scheduleLabel,
    firstJoin: row.firstJoinLabel ?? "Not joined",
    latenessMinutes: row.countedLatenessMin ?? "—",
    connectedMinutes: row.connectedMin ?? "—",
    status: ATTENDANCE_STATUS_META[row.status].label,
  }));

  return exportToExcel({
    filename: "cirvo-student-attendance",
    sheetName: "Student Attendance",
    title: "Cirvo — Student Attendance",
    columns: [
      { header: "Student", key: "student", width: 24 },
      { header: "Schedule", key: "schedule", width: 24 },
      { header: "First join", key: "firstJoin", width: 18 },
      { header: "Lateness (minutes)", key: "latenessMinutes", width: 20 },
      { header: "Connected (minutes)", key: "connectedMinutes", width: 22 },
      { header: "Status", key: "status", width: 18 },
    ],
    rows,
  });
}
