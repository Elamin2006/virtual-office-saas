import { PATHS } from "@/lib/paths";

/**
 * Demonstration data only.
 *
 * These fixtures mirror the reference dashboard designs. They are not fetched
 * from a backend and must not be treated as live attendance, presence, or
 * recording data.
 */

export type DashboardStatTone = "default" | "success" | "warning" | "featured";

export type DashboardBadgeTone = "success" | "warning" | "danger" | "info";

export interface DashboardActionLink {
  label: string;
  href: string;
}

export interface DashboardHeroSession {
  eyebrow: string;
  title: string;
  detail: string;
  primaryAction: DashboardActionLink;
  secondaryAction?: DashboardActionLink;
}

export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  detail: string;
  tone: DashboardStatTone;
}

export interface DashboardSessionItem {
  id: string;
  title: string;
  schedule: string;
  statusLabel: string;
  statusTone: DashboardBadgeTone;
  accentClassName: string;
}

export interface DashboardFollowUpStudent {
  id: string;
  name: string;
  initials: string;
  avatarClassName: string;
  note: string;
  statusLabel: string;
  statusTone: DashboardBadgeTone;
}

export interface MentorDashboardData {
  greeting: string;
  subtitle: string;
  nextSession: DashboardHeroSession;
  stats: readonly DashboardStat[];
  todaySessionsTitle: string;
  todaySessions: readonly DashboardSessionItem[];
  followUpTitle: string;
  followUpHref: string;
  followUpStudents: readonly DashboardFollowUpStudent[];
}

export interface DashboardMentorNote {
  name: string;
  initials: string;
  avatarClassName: string;
  timeLabel: string;
  message: string;
}

export interface DashboardRecordingItem {
  id: string;
  title: string;
  duration: string;
}

export interface StudentDashboardData {
  greeting: string;
  subtitle: string;
  nextSession: DashboardHeroSession;
  stats: readonly DashboardStat[];
  scheduleTitle: string;
  scheduleHref: string;
  todaySchedule: DashboardSessionItem;
  scheduleNote: string;
  mentorMessageTitle: string;
  mentorMessage: DashboardMentorNote;
  recordingsTitle: string;
  recordingsHref: string;
  recordings: readonly DashboardRecordingItem[];
}

const VIRTUAL_OFFICE_HREF = `${PATHS.dashboard}/virtual-office`;
const STUDENT_ATTENDANCE_HREF = `${PATHS.dashboard}/student-attendance`;
const SCHEDULES_HREF = `${PATHS.dashboard}/schedules`;
const RECORDINGS_HREF = `${PATHS.dashboard}/recordings`;

export const MENTOR_DASHBOARD_MOCK: MentorDashboardData = {
  greeting: "Good evening, Omar",
  subtitle:
    "You have 2 sessions today and 8 students in the Frontend cohort.",
  nextSession: {
    eyebrow: "Your next session, in 25 min",
    title: "Frontend cohort, 6:00 PM – 10:00 PM",
    detail: "Studio A, 8 students expected, 10 min grace",
    primaryAction: {
      label: "Join session",
      href: VIRTUAL_OFFICE_HREF,
    },
    secondaryAction: {
      label: "view students",
      href: STUDENT_ATTENDANCE_HREF,
    },
  },
  stats: [
    {
      id: "present-now",
      label: "Your students present now",
      value: "5",
      detail: "of 8",
      tone: "success",
    },
    {
      id: "late-today",
      label: "Late today",
      value: "2",
      detail: "After grace",
      tone: "warning",
    },
    {
      id: "attendance-this-month",
      label: "Your attendance this month",
      value: "96%",
      detail: "Minimum 80%",
      tone: "success",
    },
    {
      id: "recordings-this-week",
      label: "This week's recordings",
      value: "3",
      detail: "Uploaded to Drive",
      tone: "default",
    },
  ],
  todaySessionsTitle: "Today's sessions",
  todaySessions: [
    {
      id: "office-hours",
      title: "Office hours",
      schedule: "2:00 PM – 4:00 PM, Mentor desks",
      statusLabel: "Done",
      statusTone: "success",
      accentClassName: "bg-fuchsia-500",
    },
    {
      id: "frontend-cohort",
      title: "Frontend cohort",
      schedule: "6:00 PM – 10:00 PM, Studio A",
      statusLabel: "Next",
      statusTone: "info",
      accentClassName: "bg-indigo-500",
    },
  ],
  followUpTitle: "Students needing follow-up",
  followUpHref: STUDENT_ATTENDANCE_HREF,
  followUpStudents: [
    {
      id: "sara-nabil",
      name: "Sara Nabil",
      initials: "SN",
      avatarClassName: "bg-blue-600",
      note: "Late 12 min twice this week",
      statusLabel: "Late",
      statusTone: "warning",
    },
    {
      id: "ziad-morsy",
      name: "Ziad Morsy",
      initials: "ZM",
      avatarClassName: "bg-slate-600",
      note: "74% attendance, below the minimum",
      statusLabel: "Below minimum",
      statusTone: "danger",
    },
    {
      id: "mariam-tarek",
      name: "Mariam Tarek",
      initials: "MT",
      avatarClassName: "bg-violet-500",
      note: "Requested a review of Nov 28 attendance",
      statusLabel: "Under review",
      statusTone: "info",
    },
  ],
};

export const STUDENT_DASHBOARD_MOCK: StudentDashboardData = {
  greeting: "Hi Sara",
  subtitle: "Frontend cohort. Your mentor is Omar Haddad.",
  nextSession: {
    eyebrow: "Your next session, in 25 min",
    title: "Frontend cohort, 6:00 PM – 10:00 PM",
    detail: "Studio A, 10 min grace",
    primaryAction: {
      label: "Enter the office",
      href: VIRTUAL_OFFICE_HREF,
    },
  },
  stats: [
    {
      id: "attendance-rate",
      label: "My attendance rate",
      value: "92%",
      detail: "Above the 80% minimum",
      tone: "featured",
    },
    {
      id: "times-late",
      label: "Times late",
      value: "2",
      detail: "This month",
      tone: "warning",
    },
    {
      id: "connected-hours",
      label: "Connected hours",
      value: "71h",
      detail: "of 76h scheduled",
      tone: "default",
    },
    {
      id: "sessions-left",
      label: "Sessions left this week",
      value: "3",
      detail: "",
      tone: "default",
    },
  ],
  scheduleTitle: "My schedule today",
  scheduleHref: SCHEDULES_HREF,
  todaySchedule: {
    id: "frontend-cohort",
    title: "Frontend cohort",
    schedule: "6:00 PM – 10:00 PM, Studio A",
    statusLabel: "Next",
    statusTone: "info",
    accentClassName: "bg-violet-500",
  },
  scheduleNote:
    "Attendance counts from your first verified join. If your connection drops, just rejoin — time won't be counted twice.",
  mentorMessageTitle: "From your mentor",
  mentorMessage: {
    name: "Omar Haddad",
    initials: "OH",
    avatarClassName: "bg-violet-500",
    timeLabel: "2 hours ago",
    message:
      "Today we'll review the dashboard project. Have the screen you'll present ready before 6.",
  },
  recordingsTitle: "New recordings",
  recordingsHref: RECORDINGS_HREF,
  recordings: [
    {
      id: "frontend-nov-29",
      title: "Frontend cohort, Nov 29",
      duration: "4h",
    },
    {
      id: "frontend-nov-28",
      title: "Frontend cohort, Nov 28",
      duration: "3h 50m",
    },
  ],
};
