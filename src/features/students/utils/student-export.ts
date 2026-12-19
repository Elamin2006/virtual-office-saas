import type { StudentRecord } from "@/features/students/data/students-mock";
import { exportToExcel } from "@/lib/exports/export-to-excel";

interface StudentExportRow {
  name: string;
  phone: string;
  cohort: string;
  mentor: string;
  attendance: number;
  lateArrivals: number;
  status: string;
  connectedTime: string;
  joinedDate: string;
}

export function exportStudentsToExcel(
  students: readonly StudentRecord[],
): Promise<void> {
  const rows: StudentExportRow[] = students.map((student) => ({
    name: student.name,
    phone: student.phone,
    cohort: student.cohort,
    mentor: student.mentor,
    attendance: student.attendance,
    lateArrivals: student.late,
    status: student.status,
    connectedTime: student.connected,
    joinedDate: student.joinedDate,
  }));

  return exportToExcel({
    filename: "cirvo-students",
    sheetName: "Students",
    title: "Cirvo — Student Directory",
    columns: [
      { header: "Student", key: "name", width: 26 },
      { header: "Phone", key: "phone", width: 22 },
      { header: "Cohort", key: "cohort", width: 16 },
      { header: "Mentor", key: "mentor", width: 24 },
      { header: "Attendance (%)", key: "attendance", width: 17, numberFormat: '0"%"' },
      { header: "Late arrivals", key: "lateArrivals", width: 15 },
      { header: "Status", key: "status", width: 18 },
      { header: "Connected time", key: "connectedTime", width: 18 },
      { header: "Joined", key: "joinedDate", width: 18 },
    ],
    rows,
  });
}
