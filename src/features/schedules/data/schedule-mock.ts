

export const SCHEDULE_DAY_KEYS = [
  "sat",
  "sun",
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
] as const;

export type ScheduleDayKey = (typeof SCHEDULE_DAY_KEYS)[number];

export const SCHEDULE_DAY_LABELS: Record<ScheduleDayKey, string> = {
  sat: "Sat",
  sun: "Sun",
  mon: "Mon",
  tue: "Tue",
  wed: "Wed",
  thu: "Thu",
  fri: "Fri",
};

export interface ScheduleDay {
  key: ScheduleDayKey;
  label: string;
  date: string;
}

export const SCHEDULE_WEEK_THIS: readonly ScheduleDay[] = [
  { key: "sat", label: "Sat", date: "28" },
  { key: "sun", label: "Sun", date: "29" },
  { key: "mon", label: "Mon", date: "30" },
  { key: "tue", label: "Tue", date: "1" },
  { key: "wed", label: "Wed", date: "2" },
  { key: "thu", label: "Thu", date: "3" },
  { key: "fri", label: "Fri", date: "4" },
];

export const SCHEDULE_WEEK_NEXT: readonly ScheduleDay[] = [
  { key: "sat", label: "Sat", date: "5" },
  { key: "sun", label: "Sun", date: "6" },
  { key: "mon", label: "Mon", date: "7" },
  { key: "tue", label: "Tue", date: "8" },
  { key: "wed", label: "Wed", date: "9" },
  { key: "thu", label: "Thu", date: "10" },
  { key: "fri", label: "Fri", date: "11" },
];

export const SCHEDULE_TODAY_KEY: ScheduleDayKey = "tue";

/** Display-only timezone label. Times are not converted in this demo. */
export const SCHEDULE_TIMEZONE_LABEL = "Africa/Cairo";

export const SCHEDULE_GRID_START_MINUTE = 9 * 60;
export const SCHEDULE_GRID_END_MINUTE = 22 * 60;
export const SCHEDULE_ROW_HEIGHT = 62;

export const SCHEDULE_GRID_MINUTES =
  SCHEDULE_GRID_END_MINUTE - SCHEDULE_GRID_START_MINUTE;

export const SCHEDULE_GRID_HEIGHT =
  (SCHEDULE_GRID_MINUTES / 60) * SCHEDULE_ROW_HEIGHT;

export const SCHEDULE_GRID_HOURS: readonly number[] = Array.from(
  { length: SCHEDULE_GRID_MINUTES / 60 + 1 },
  (_, index) => SCHEDULE_GRID_START_MINUTE / 60 + index,
);

export type ScheduleEventTone = "violet" | "blue" | "teal" | "pink" | "amber";

export type ScheduleAudience = "all" | "mentors" | "students";

export interface ScheduleEvent {
  id: string;
  title: string;
  day: ScheduleDayKey;
  startMinute: number;
  endMinute: number;
  tone: ScheduleEventTone;
  audience: ScheduleAudience;
  graceMinutes?: number;
  isHoliday?: boolean;
}

export const ADMIN_SCHEDULE_EVENTS: readonly ScheduleEvent[] = [
  {
    id: "frontend-cohort-sat",
    title: "Frontend cohort",
    day: "sat",
    startMinute: 540,
    endMinute: 780,
    tone: "violet",
    audience: "all",
    graceMinutes: 10,
  },
  {
    id: "omar-office-hours-sat",
    title: "Omar, office hours",
    day: "sat",
    startMinute: 840,
    endMinute: 960,
    tone: "pink",
    audience: "mentors",
    graceMinutes: 10,
  },
  {
    id: "frontend-cohort-sun",
    title: "Frontend cohort",
    day: "sun",
    startMinute: 540,
    endMinute: 780,
    tone: "violet",
    audience: "all",
    graceMinutes: 10,
  },
  {
    id: "uiux-studio-sun",
    title: "UI/UX studio",
    day: "sun",
    startMinute: 780,
    endMinute: 1020,
    tone: "teal",
    audience: "all",
    graceMinutes: 10,
  },
  {
    id: "backend-cohort-mon",
    title: "Backend cohort",
    day: "mon",
    startMinute: 600,
    endMinute: 840,
    tone: "blue",
    audience: "all",
    graceMinutes: 10,
  },
  {
    id: "hany-office-hours-mon",
    title: "Hany, office hours",
    day: "mon",
    startMinute: 900,
    endMinute: 1020,
    tone: "pink",
    audience: "mentors",
    graceMinutes: 10,
  },
  {
    id: "backend-cohort-tue",
    title: "Backend cohort",
    day: "tue",
    startMinute: 600,
    endMinute: 840,
    tone: "blue",
    audience: "all",
    graceMinutes: 10,
  },
  {
    id: "extra-session-tue",
    title: "Extra session",
    day: "tue",
    startMinute: 960,
    endMinute: 1050,
    tone: "amber",
    audience: "students",
    graceMinutes: 10,
  },
  {
    id: "evening-track-tue",
    title: "Evening track",
    day: "tue",
    startMinute: 1080,
    endMinute: 1320,
    tone: "violet",
    audience: "all",
    graceMinutes: 10,
  },
  {
    id: "uiux-studio-wed",
    title: "UI/UX studio",
    day: "wed",
    startMinute: 780,
    endMinute: 1020,
    tone: "teal",
    audience: "all",
    graceMinutes: 10,
  },
  {
    id: "evening-track-wed",
    title: "Evening track",
    day: "wed",
    startMinute: 1080,
    endMinute: 1320,
    tone: "violet",
    audience: "all",
    graceMinutes: 10,
  },
  {
    id: "layla-review-thu",
    title: "Layla, review",
    day: "thu",
    startMinute: 660,
    endMinute: 780,
    tone: "pink",
    audience: "mentors",
    graceMinutes: 10,
  },
  {
    id: "public-holiday-thu",
    title: "Public holiday",
    day: "thu",
    startMinute: 900,
    endMinute: 1020,
    tone: "teal",
    audience: "all",
    isHoliday: true,
  },
];

export const STUDENT_SCHEDULE_EVENTS: readonly ScheduleEvent[] = [
  {
    id: "student-frontend-sat",
    title: "Frontend cohort",
    day: "sat",
    startMinute: 540,
    endMinute: 780,
    tone: "violet",
    audience: "all",
  },
  {
    id: "student-office-hours-sat",
    title: "Office hours (optional)",
    day: "sat",
    startMinute: 840,
    endMinute: 960,
    tone: "pink",
    audience: "all",
  },
  {
    id: "student-frontend-sun",
    title: "Frontend cohort",
    day: "sun",
    startMinute: 540,
    endMinute: 780,
    tone: "violet",
    audience: "all",
  },
  {
    id: "student-frontend-tue",
    title: "Frontend cohort",
    day: "tue",
    startMinute: 1080,
    endMinute: 1320,
    tone: "violet",
    audience: "all",
  },
  {
    id: "student-project-review-wed",
    title: "Project review",
    day: "wed",
    startMinute: 1080,
    endMinute: 1200,
    tone: "amber",
    audience: "all",
  },
  {
    id: "student-frontend-thu",
    title: "Frontend cohort",
    day: "thu",
    startMinute: 1200,
    endMinute: 1320,
    tone: "violet",
    audience: "all",
  },
];

export type ScheduleAudienceFilterValue = "everyone" | "mentors" | "students";

export const SCHEDULE_AUDIENCE_OPTIONS: readonly {
  value: ScheduleAudienceFilterValue;
  label: string;
}[] = [
  { value: "everyone", label: "Everyone" },
  { value: "mentors", label: "Mentors" },
  { value: "students", label: "Students" },
];

export const SCHEDULE_ASSIGNMENT_OPTIONS = [
  { value: "frontend-cohort", label: "Frontend cohort" },
  { value: "backend-cohort", label: "Backend cohort" },
  { value: "uiux-studio", label: "UI/UX studio" },
  { value: "evening-track", label: "Evening track" },
  { value: "omar-haddad", label: "Omar Haddad · Mentor" },
  { value: "hany-farouk", label: "Hany Farouk · Mentor" },
  { value: "layla-mansour", label: "Layla Mansour · Mentor" },
] as const;

export const SCHEDULE_TIMEZONE_OPTIONS = [
  { value: "Africa/Cairo", label: "Africa/Cairo" },
  { value: "Asia/Riyadh", label: "Asia/Riyadh" },
  { value: "Europe/London", label: "Europe/London" },
  { value: "UTC", label: "UTC" },
] as const;

export function filterScheduleEvents(
  events: readonly ScheduleEvent[],
  filter: ScheduleAudienceFilterValue,
): ScheduleEvent[] {
  if (filter === "everyone") {
    return [...events];
  }

  return events.filter(
    (event) => event.audience === "all" || event.audience === filter,
  );
}

export function formatScheduleHourLabel(hour: number): string {
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;

  return `${hour12} ${period}`;
}

export function formatScheduleTime(minutes: number): string {
  const hours24 = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

  return `${hours12}:${String(remainingMinutes).padStart(2, "0")} ${period}`;
}

export function formatScheduleRange(
  startMinute: number,
  endMinute: number,
): string {
  return `${formatScheduleTime(startMinute)} – ${formatScheduleTime(endMinute)}`;
}

export function getScheduleEventLayout(
  startMinute: number,
  endMinute: number,
): { top: number; height: number } {
  const clampedStart = Math.max(
    SCHEDULE_GRID_START_MINUTE,
    Math.min(startMinute, SCHEDULE_GRID_END_MINUTE),
  );

  const clampedEnd = Math.max(
    clampedStart,
    Math.min(endMinute, SCHEDULE_GRID_END_MINUTE),
  );

  return {
    top:
      ((clampedStart - SCHEDULE_GRID_START_MINUTE) / SCHEDULE_GRID_MINUTES) *
      SCHEDULE_GRID_HEIGHT,
    height:
      ((clampedEnd - clampedStart) / SCHEDULE_GRID_MINUTES) *
      SCHEDULE_GRID_HEIGHT,
  };
}
