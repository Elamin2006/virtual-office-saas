import type {
  ReportMemberRow,
  ReportPeriod,
} from "@/features/reports/data/reports-mock";
import { exportToExcel } from "@/lib/exports/export-to-excel";

interface ReportMemberExportRow {
  member: string;
  team: string;
  role: string;
  attendedSessions: number;
  scheduledSessions: number;
  punctuality: number;
  averageLatenessMinutes: number;
  connectedHours: number;
  scheduledHours: number;
  leftEarly: number;
}

const PERIOD_LABELS: Record<ReportPeriod, string> = {
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
};

export function exportReportMembersToExcel(
  rows: readonly ReportMemberRow[],
  period: ReportPeriod,
): Promise<void> {
  const exportRows: ReportMemberExportRow[] = rows.map((row) => ({
    member: row.name,
    team: row.team,
    role: row.role,
    attendedSessions: row.attendedSessions,
    scheduledSessions: row.scheduledSessions,
    punctuality: row.punctualityPercent,
    averageLatenessMinutes: row.avgLatenessMin,
    connectedHours: row.connectedHours,
    scheduledHours: row.scheduledHours,
    leftEarly: row.leftEarly,
  }));

  return exportToExcel({
    filename: `cirvo-${period}-reports`,
    sheetName: `${PERIOD_LABELS[period]} Report`,
    title: `Cirvo — ${PERIOD_LABELS[period]} Member Report`,
    columns: [
      { header: "Member", key: "member", width: 24 },
      { header: "Team", key: "team", width: 16 },
      { header: "Role", key: "role", width: 14 },
      { header: "Attended sessions", key: "attendedSessions", width: 20 },
      { header: "Scheduled sessions", key: "scheduledSessions", width: 21 },
      {
        header: "Punctuality (%)",
        key: "punctuality",
        width: 17,
        numberFormat: '0"%"',
      },
      {
        header: "Average lateness (min)",
        key: "averageLatenessMinutes",
        width: 23,
      },
      { header: "Connected hours", key: "connectedHours", width: 18 },
      { header: "Scheduled hours", key: "scheduledHours", width: 18 },
      { header: "Left early", key: "leftEarly", width: 14 },
    ],
    rows: exportRows,
  });
}
