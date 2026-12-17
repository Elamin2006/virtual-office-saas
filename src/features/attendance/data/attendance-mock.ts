export const ATTENDANCE_TEAMS = ["Frontend", "Backend", "UI/UX"] as const;

export type AttendanceTeam = (typeof ATTENDANCE_TEAMS)[number];

export const ATTENDANCE_ROLES = ["Mentor", "Student"] as const;

export type AttendanceRole = (typeof ATTENDANCE_ROLES)[number];

export const ATTENDANCE_STATUSES = [
  "on_time",
  "late",
  "absent",
  "partial",
  "excused",
  "pending_review",
] as const;

export type AttendanceStatus = (typeof ATTENDANCE_STATUSES)[number];

export const ATTENDANCE_ALL_VALUE = "all";

export const ATTENDANCE_DEFAULT_DATE = "2026-01-21";

export const ATTENDANCE_DATE_OPTIONS = [
  { value: ATTENDANCE_DEFAULT_DATE, label: "21/01/2026" },
  { value: "2026-01-20", label: "20/01/2026" },
  { value: "2026-01-19", label: "19/01/2026" },
] as const;

export interface AttendanceStatusMeta {
  label: string;
  csvValue: string;
  badgeClassName: string;
  dotClassName: string;
}

export const ATTENDANCE_STATUS_META: Record<
  AttendanceStatus,
  AttendanceStatusMeta
> = {
  on_time: {
    label: "On time",
    csvValue: "ontime",
    badgeClassName: "bg-[#E8F4EF] text-[#0F7B54]",
    dotClassName: "bg-[#0F7B54]",
  },
  late: {
    label: "Late",
    csvValue: "late",
    badgeClassName: "bg-[#F8EFE3] text-[#B45309]",
    dotClassName: "bg-[#B45309]",
  },
  absent: {
    label: "Absent",
    csvValue: "absent",
    badgeClassName: "bg-[#F8EDED] text-[#C42B2B]",
    dotClassName: "bg-[#C42B2B]",
  },
  partial: {
    label: "Partial",
    csvValue: "partial",
    badgeClassName: "bg-[#EFF2F9] text-[#2346A8]",
    dotClassName: "bg-[#2346A8]",
  },
  excused: {
    label: "Excused",
    csvValue: "excused",
    badgeClassName: "bg-[#EFF2F9] text-[#2346A8]",
    dotClassName: "bg-[#2346A8]",
  },
  pending_review: {
    label: "Pending review",
    csvValue: "pending",
    badgeClassName: "bg-[#F8EFE3] text-[#B45309]",
    dotClassName: "bg-[#B45309]",
  },
};

export interface AttendanceRow {
  id: string;
  name: string;
  initials: string;
  role: AttendanceRole;
  team: AttendanceTeam;
  avatarClassName: string;
  scheduledStartLabel: string;
  scheduledRangeLabel: string;
  scheduledMinutes: number;
  firstJoinLabel: string | null;
  countedLatenessMin: number;
  connectedMin: number | null;
  disconnects: number;
  status: AttendanceStatus;
}

export const TODAYS_ATTENDANCE_ROWS: readonly AttendanceRow[] = [
  {
    id: "omar-haddad",
    name: "Omar Haddad",
    initials: "OH",
    role: "Mentor",
    team: "Frontend",
    avatarClassName: "bg-violet-500",
    scheduledStartLabel: "9:00 AM",
    scheduledRangeLabel: "9:00 AM – 1:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "9:58 AM",
    countedLatenessMin: 0,
    connectedMin: 220,
    disconnects: 0,
    status: "on_time",
  },
  {
    id: "sara-nabil",
    name: "Sara Nabil",
    initials: "SN",
    role: "Student",
    team: "Frontend",
    avatarClassName: "bg-blue-500",
    scheduledStartLabel: "9:00 AM",
    scheduledRangeLabel: "9:00 AM – 1:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "10:12 AM",
    countedLatenessMin: 2,
    connectedMin: 191,
    disconnects: 3,
    status: "late",
  },
  {
    id: "youssef-kamal",
    name: "Youssef Kamal",
    initials: "YK",
    role: "Student",
    team: "Backend",
    avatarClassName: "bg-cyan-500",
    scheduledStartLabel: "10:00 AM",
    scheduledRangeLabel: "10:00 AM – 2:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "10:25 AM",
    countedLatenessMin: 0,
    connectedMin: 206,
    disconnects: 2,
    status: "on_time",
  },
  {
    id: "laila-mansour",
    name: "Laila Mansour",
    initials: "LM",
    role: "Mentor",
    team: "UI/UX",
    avatarClassName: "bg-amber-700",
    scheduledStartLabel: "10:00 AM",
    scheduledRangeLabel: "10:00 AM – 2:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "12:55 PM",
    countedLatenessMin: 0,
    connectedMin: 150,
    disconnects: 4,
    status: "pending_review",
  },
  {
    id: "karim-saeed",
    name: "Karim Saeed",
    initials: "KS",
    role: "Student",
    team: "Backend",
    avatarClassName: "bg-red-600",
    scheduledStartLabel: "10:00 AM",
    scheduledRangeLabel: "10:00 AM – 2:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "1:15 PM",
    countedLatenessMin: 15,
    connectedMin: 157,
    disconnects: 0,
    status: "late",
  },
  {
    id: "nour-hassan",
    name: "Nour Hassan",
    initials: "NH",
    role: "Student",
    team: "UI/UX",
    avatarClassName: "bg-teal-700",
    scheduledStartLabel: "1:00 PM",
    scheduledRangeLabel: "1:00 PM – 5:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: null,
    countedLatenessMin: 0,
    connectedMin: 185,
    disconnects: 3,
    status: "on_time",
  },
  {
    id: "hany-fathy",
    name: "Hany Fathy",
    initials: "HF",
    role: "Mentor",
    team: "Backend",
    avatarClassName: "bg-teal-700",
    scheduledStartLabel: "1:00 PM",
    scheduledRangeLabel: "1:00 PM – 5:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "2:06 PM",
    countedLatenessMin: 5,
    connectedMin: 153,
    disconnects: 2,
    status: "late",
  },
  {
    id: "mariam-tarek",
    name: "Mariam Tarek",
    initials: "MT",
    role: "Student",
    team: "Frontend",
    avatarClassName: "bg-violet-500",
    scheduledStartLabel: "2:00 PM",
    scheduledRangeLabel: "2:00 PM – 6:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: null,
    countedLatenessMin: 0,
    connectedMin: null,
    disconnects: 0,
    status: "excused",
  },
  {
    id: "ahmed-samir",
    name: "Ahmed Samir",
    initials: "AS",
    role: "Student",
    team: "Backend",
    avatarClassName: "bg-teal-600",
    scheduledStartLabel: "2:00 PM",
    scheduledRangeLabel: "2:00 PM – 6:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "6:15 PM",
    countedLatenessMin: 0,
    connectedMin: 164,
    disconnects: 0,
    status: "on_time",
  },
  {
    id: "farida-aly",
    name: "Farida Aly",
    initials: "FA",
    role: "Student",
    team: "UI/UX",
    avatarClassName: "bg-orange-700",
    scheduledStartLabel: "6:00 PM",
    scheduledRangeLabel: "6:00 PM – 10:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: null,
    countedLatenessMin: 0,
    connectedMin: 217,
    disconnects: 3,
    status: "on_time",
  },
  {
    id: "ziad-morsy",
    name: "Ziad Morsy",
    initials: "ZM",
    role: "Student",
    team: "Frontend",
    avatarClassName: "bg-slate-900",
    scheduledStartLabel: "6:00 PM",
    scheduledRangeLabel: "6:00 PM – 10:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "5:55 PM",
    countedLatenessMin: 5,
    connectedMin: 185,
    disconnects: 2,
    status: "late",
  },
  {
    id: "dina-fouad",
    name: "Dina Fouad",
    initials: "DF",
    role: "Student",
    team: "UI/UX",
    avatarClassName: "bg-indigo-700",
    scheduledStartLabel: "6:00 PM",
    scheduledRangeLabel: "6:00 PM – 10:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "7:10 PM",
    countedLatenessMin: 60,
    connectedMin: 95,
    disconnects: 0,
    status: "absent",
  },
  {
    id: "tamer-gad",
    name: "Tamer Gad",
    initials: "TG",
    role: "Student",
    team: "Backend",
    avatarClassName: "bg-sky-700",
    scheduledStartLabel: "2:00 PM",
    scheduledRangeLabel: "2:00 PM – 6:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "2:04 PM",
    countedLatenessMin: 0,
    connectedMin: 224,
    disconnects: 1,
    status: "on_time",
  },
  {
    id: "salma-reda",
    name: "Salma Reda",
    initials: "SR",
    role: "Student",
    team: "Frontend",
    avatarClassName: "bg-rose-700",
    scheduledStartLabel: "6:00 PM",
    scheduledRangeLabel: "6:00 PM – 10:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "6:18 PM",
    countedLatenessMin: 0,
    connectedMin: 125,
    disconnects: 2,
    status: "partial",
  },
];

export function countAttendanceByStatus(
  rows: readonly AttendanceRow[],
): Record<AttendanceStatus, number> {
  const counts: Record<AttendanceStatus, number> = {
    on_time: 0,
    late: 0,
    absent: 0,
    partial: 0,
    excused: 0,
    pending_review: 0,
  };

  for (const row of rows) {
    counts[row.status] += 1;
  }

  return counts;
}

export function formatMinutesAsDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

const ATTENDANCE_CSV_HEADER = [
  "member",
  "team",
  "scheduled_start",
  "first_join",
  "counted_lateness_min",
  "connected_min",
  "disconnects",
  "status",
] as const;

function toCsvCell(value: string | number): string {
  const text = String(value);

  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function buildAttendanceCsv(rows: readonly AttendanceRow[]): string {
  const lines: string[] = [ATTENDANCE_CSV_HEADER.join(",")];

  for (const row of rows) {
    lines.push(
      [
        row.name,
        row.team,
        row.scheduledStartLabel,
        row.firstJoinLabel ?? "",
        row.countedLatenessMin,
        row.connectedMin ?? 0,
        row.disconnects,
        ATTENDANCE_STATUS_META[row.status].csvValue,
      ]
        .map(toCsvCell)
        .join(","),
    );
  }

  return lines.join("\n");
}

export interface StudentAttendanceRow {
  id: string;
  name: string;
  initials: string;
  avatarClassName: string;
  scheduleLabel: string;
  scheduledStartLabel: string;
  scheduledMinutes: number;
  firstJoinLabel: string | null;
  countedLatenessMin: number | null;
  connectedMin: number | null;
  status: AttendanceStatus;
}

export interface StudentAttendanceSummary {
  present: number;
  cohortTotal: number;
  late: number;
  absent: number;
  averageConnectedLabel: string;
}

export const STUDENT_ATTENDANCE_ROWS: readonly StudentAttendanceRow[] = [
  {
    id: "sara-nabil",
    name: "Sara Nabil",
    initials: "SN",
    avatarClassName: "bg-blue-500",
    scheduleLabel: "6:00 PM – 10:00 PM",
    scheduledStartLabel: "6:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "6:07 PM",
    countedLatenessMin: 0,
    connectedMin: 220,
    status: "on_time",
  },
  {
    id: "mariam-tarek",
    name: "Mariam Tarek",
    initials: "MT",
    avatarClassName: "bg-violet-500",
    scheduleLabel: "6:00 PM – 10:00 PM",
    scheduledStartLabel: "6:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: null,
    countedLatenessMin: null,
    connectedMin: null,
    status: "excused",
  },
  {
    id: "ziad-morsy",
    name: "Ziad Morsy",
    initials: "ZM",
    avatarClassName: "bg-indigo-700",
    scheduleLabel: "6:00 PM – 10:00 PM",
    scheduledStartLabel: "6:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "6:22 PM",
    countedLatenessMin: 12,
    connectedMin: 198,
    status: "late",
  },
  {
    id: "salma-reda",
    name: "Salma Reda",
    initials: "SR",
    avatarClassName: "bg-red-600",
    scheduleLabel: "6:00 PM – 10:00 PM",
    scheduledStartLabel: "6:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: null,
    countedLatenessMin: null,
    connectedMin: null,
    status: "absent",
  },
  {
    id: "nour-hassan",
    name: "Nour Hassan",
    initials: "NH",
    avatarClassName: "bg-teal-700",
    scheduleLabel: "6:00 PM – 10:00 PM",
    scheduledStartLabel: "6:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "6:05 PM",
    countedLatenessMin: 0,
    connectedMin: 95,
    status: "partial",
  },
  {
    id: "farida-ali",
    name: "Farida Ali",
    initials: "FA",
    avatarClassName: "bg-orange-700",
    scheduleLabel: "6:00 PM – 10:00 PM",
    scheduledStartLabel: "6:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "6:18 PM",
    countedLatenessMin: 8,
    connectedMin: 210,
    status: "late",
  },
  {
    id: "youssef-kamal",
    name: "Youssef Kamal",
    initials: "YK",
    avatarClassName: "bg-cyan-500",
    scheduleLabel: "6:00 PM – 10:00 PM",
    scheduledStartLabel: "6:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "5:59 PM",
    countedLatenessMin: 0,
    connectedMin: 235,
    status: "on_time",
  },
  {
    id: "ahmed-samir",
    name: "Ahmed Samir",
    initials: "AS",
    avatarClassName: "bg-teal-600",
    scheduleLabel: "6:00 PM – 10:00 PM",
    scheduledStartLabel: "6:00 PM",
    scheduledMinutes: 240,
    firstJoinLabel: "6:01 PM",
    countedLatenessMin: 0,
    connectedMin: 228,
    status: "on_time",
  },
];


export const STUDENT_ATTENDANCE_SUMMARY: StudentAttendanceSummary = {
  present: 5,
  cohortTotal: 8,
  late: 2,
  absent: 1,
  averageConnectedLabel: "3h 12m",
};

const STUDENT_ATTENDANCE_CSV_HEADER = [
  "student",
  "schedule",
  "first_join",
  "counted_lateness_min",
  "connected_min",
  "status",
] as const;

export function buildStudentAttendanceCsv(
  rows: readonly StudentAttendanceRow[],
): string {
  const lines: string[] = [STUDENT_ATTENDANCE_CSV_HEADER.join(",")];

  for (const row of rows) {
    lines.push(
      [
        row.name,
        row.scheduleLabel,
        row.firstJoinLabel ?? "",
        row.countedLatenessMin ?? "",
        row.connectedMin ?? "",
        ATTENDANCE_STATUS_META[row.status].csvValue,
      ]
        .map(toCsvCell)
        .join(","),
    );
  }

  return lines.join("\n");
}
