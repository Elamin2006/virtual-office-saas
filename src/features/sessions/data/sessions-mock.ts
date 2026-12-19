import type { ScheduleEventTone } from "@/features/schedules/data/schedule-mock";


export type SessionsRangeValue = "this-week" | "next-week" | "past";

export interface SessionsRangeMeta {
  label: string;
  description: string;
}

export const SESSIONS_RANGE_ORDER: readonly SessionsRangeValue[] = [
  "this-week",
  "next-week",
  "past",
];

export const SESSIONS_RANGE_META: Record<
  SessionsRangeValue,
  SessionsRangeMeta
> = {
  "this-week": {
    label: "This week",
    description:
      "Sessions you host this week. Recording is available when your organization allows it.",
  },
  "next-week": {
    label: "Next week",
    description:
      "Sessions you host next week. Recording is available when your organization allows it.",
  },
  past: {
    label: "Past",
    description:
      "Sessions you hosted before this week. Recording is available when your organization allows it.",
  },
};

export type SessionStatus = "done" | "today" | "upcoming";

export interface SessionStatusMeta {
  label: string;
  badgeClassName: string;
  dotClassName: string;
}

export const SESSION_STATUS_META: Record<SessionStatus, SessionStatusMeta> = {
  done: {
    label: "Done",
    badgeClassName:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    dotClassName: "bg-emerald-600 dark:bg-emerald-400",
  },
  today: {
    label: "Today",
    badgeClassName:
      "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
    dotClassName: "bg-blue-500 dark:bg-blue-400",
  },
  upcoming: {
    label: "Upcoming",
    badgeClassName:
      "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
    dotClassName: "bg-blue-500 dark:bg-blue-400",
  },
};

export type SessionParticipation =
  | { kind: "attended"; present: number; total: number }
  | { kind: "joined"; count: number }
  | { kind: "expected"; count: number };

export interface SessionItem {
  id: string;
  dayLabel: string;
  title: string;
  tone: ScheduleEventTone;
  startMinute: number;
  endMinute: number;
  location: string;
  participation: SessionParticipation;
  status: SessionStatus;
  recordingAvailable?: boolean;
}

export function formatSessionParticipation(
  participation: SessionParticipation,
): string {
  switch (participation.kind) {
    case "attended":
      return `${participation.present} of ${participation.total} attended`;

    case "joined":
      return `${participation.count} ${
        participation.count === 1 ? "student" : "students"
      } joined`;

    case "expected":
      return `${participation.count} expected`;
  }
}

const THIS_WEEK_SESSIONS: readonly SessionItem[] = [
  {
    id: "this-sat-28-frontend-cohort",
    dayLabel: "Sat 28",
    title: "Frontend cohort",
    tone: "violet",
    startMinute: 540,
    endMinute: 780,
    location: "Studio A",
    participation: { kind: "attended", present: 8, total: 8 },
    status: "done",
    recordingAvailable: true,
  },
  {
    id: "this-sat-28-office-hours",
    dayLabel: "Sat 28",
    title: "Office hours",
    tone: "pink",
    startMinute: 840,
    endMinute: 960,
    location: "Mentor desks",
    participation: { kind: "joined", count: 3 },
    status: "done",
    recordingAvailable: true,
  },
  {
    id: "this-sun-29-frontend-cohort",
    dayLabel: "Sun 29",
    title: "Frontend cohort",
    tone: "violet",
    startMinute: 540,
    endMinute: 780,
    location: "Studio A",
    participation: { kind: "attended", present: 7, total: 8 },
    status: "done",
    recordingAvailable: true,
  },
  {
    id: "this-tue-1-frontend-cohort",
    dayLabel: "Tue 1",
    title: "Frontend cohort",
    tone: "violet",
    startMinute: 1080,
    endMinute: 1320,
    location: "Studio A",
    participation: { kind: "expected", count: 8 },
    status: "today",
  },
  {
    id: "this-wed-2-project-review",
    dayLabel: "Wed 2",
    title: "Project review",
    tone: "amber",
    startMinute: 1080,
    endMinute: 1200,
    location: "Focus room",
    participation: { kind: "expected", count: 4 },
    status: "upcoming",
  },
  {
    id: "this-thu-3-frontend-cohort",
    dayLabel: "Thu 3",
    title: "Frontend cohort",
    tone: "violet",
    startMinute: 1080,
    endMinute: 1320,
    location: "Studio A",
    participation: { kind: "expected", count: 8 },
    status: "upcoming",
  },
];

const NEXT_WEEK_SESSIONS: readonly SessionItem[] = [
  {
    id: "next-sat-5-frontend-cohort",
    dayLabel: "Sat 5",
    title: "Frontend cohort",
    tone: "violet",
    startMinute: 540,
    endMinute: 780,
    location: "Studio A",
    participation: { kind: "expected", count: 8 },
    status: "upcoming",
  },
  {
    id: "next-sat-5-office-hours",
    dayLabel: "Sat 5",
    title: "Office hours",
    tone: "pink",
    startMinute: 840,
    endMinute: 960,
    location: "Mentor desks",
    participation: { kind: "expected", count: 3 },
    status: "upcoming",
  },
  {
    id: "next-sun-6-frontend-cohort",
    dayLabel: "Sun 6",
    title: "Frontend cohort",
    tone: "violet",
    startMinute: 540,
    endMinute: 780,
    location: "Studio A",
    participation: { kind: "expected", count: 8 },
    status: "upcoming",
  },
  {
    id: "next-tue-8-frontend-cohort",
    dayLabel: "Tue 8",
    title: "Frontend cohort",
    tone: "violet",
    startMinute: 1080,
    endMinute: 1320,
    location: "Studio A",
    participation: { kind: "expected", count: 8 },
    status: "upcoming",
  },
  {
    id: "next-wed-9-project-review",
    dayLabel: "Wed 9",
    title: "Project review",
    tone: "amber",
    startMinute: 1080,
    endMinute: 1200,
    location: "Focus room",
    participation: { kind: "expected", count: 4 },
    status: "upcoming",
  },
];

const PAST_SESSIONS: readonly SessionItem[] = [
  {
    id: "past-wed-25-project-review",
    dayLabel: "Wed 25",
    title: "Project review",
    tone: "amber",
    startMinute: 1080,
    endMinute: 1200,
    location: "Focus room",
    participation: { kind: "attended", present: 4, total: 4 },
    status: "done",
    recordingAvailable: false,
  },
  {
    id: "past-tue-24-frontend-cohort",
    dayLabel: "Tue 24",
    title: "Frontend cohort",
    tone: "violet",
    startMinute: 1080,
    endMinute: 1320,
    location: "Studio A",
    participation: { kind: "attended", present: 8, total: 8 },
    status: "done",
    recordingAvailable: true,
  },
  {
    id: "past-sun-22-frontend-cohort",
    dayLabel: "Sun 22",
    title: "Frontend cohort",
    tone: "violet",
    startMinute: 540,
    endMinute: 780,
    location: "Studio A",
    participation: { kind: "attended", present: 6, total: 8 },
    status: "done",
    recordingAvailable: true,
  },
  {
    id: "past-sat-21-office-hours",
    dayLabel: "Sat 21",
    title: "Office hours",
    tone: "pink",
    startMinute: 840,
    endMinute: 960,
    location: "Mentor desks",
    participation: { kind: "joined", count: 1 },
    status: "done",
    recordingAvailable: true,
  },
  {
    id: "past-sat-21-frontend-cohort",
    dayLabel: "Sat 21",
    title: "Frontend cohort",
    tone: "violet",
    startMinute: 540,
    endMinute: 780,
    location: "Studio A",
    participation: { kind: "attended", present: 8, total: 8 },
    status: "done",
    recordingAvailable: true,
  },
];

export const SESSIONS_BY_RANGE: Record<
  SessionsRangeValue,
  readonly SessionItem[]
> = {
  "this-week": THIS_WEEK_SESSIONS,
  "next-week": NEXT_WEEK_SESSIONS,
  past: PAST_SESSIONS,
};
