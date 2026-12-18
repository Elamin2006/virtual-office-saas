/**
 * Demonstration data only.
 *
 * These report figures mirror the supplied reference design and are static
 * fixtures used to exercise the Reports UI. They are not live attendance or
 * confirmed connected-time records, and nothing is read from or written to a
 * backend. Replace them when the reports API is available.
 */

export const REPORT_PERIODS = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
] as const;

export type ReportPeriod = (typeof REPORT_PERIODS)[number]["value"];

export const REPORTS_DEMO_DEFAULT_PERIOD: ReportPeriod = "monthly";

export const REPORTS_DEMO_FORM_RECIPIENTS =
  "mona@masar.academy, ops@masar.academy";

export const REPORT_MEMBER_TEAMS = ["Frontend", "Backend", "UI/UX"] as const;

export type ReportMemberTeam = (typeof REPORT_MEMBER_TEAMS)[number];

export const REPORT_MEMBER_ROLES = ["Mentor", "Student"] as const;

export type ReportMemberRole = (typeof REPORT_MEMBER_ROLES)[number];

export interface ReportHoursPoint {
  label: string;
  scheduledHours: number;
  verifiedConnectedHours: number;
}

export interface ReportPunctualityPoint {
  label: string;
  punctualityPercent: number;
}

export interface ReportMemberProfile {
  id: string;
  name: string;
  initials: string;
  team: ReportMemberTeam;
  role: ReportMemberRole;
  avatarClassName: string;
}

export interface ReportMemberStats {
  attendedSessions: number;
  scheduledSessions: number;
  punctualityPercent: number;
  avgLatenessMin: number;
  connectedHours: number;
  scheduledHours: number;
  leftEarly: number;
}

export interface ReportMemberRow
  extends ReportMemberProfile, ReportMemberStats {}

export interface ReportPeriodDataset {
  hours: {
    axisMaxHours: number;
    points: readonly ReportHoursPoint[];
  };
  punctuality: {
    axisMinPercent: number;
    axisMaxPercent: number;
    points: readonly ReportPunctualityPoint[];
  };
  members: readonly ReportMemberRow[];
}

const MEMBER_PROFILES: readonly ReportMemberProfile[] = [
  {
    id: "omar-haddad",
    name: "Omar Haddad",
    initials: "OH",
    team: "Frontend",
    role: "Mentor",
    avatarClassName: "bg-violet-500",
  },
  {
    id: "sara-nabil",
    name: "Sara Nabil",
    initials: "SN",
    team: "Frontend",
    role: "Student",
    avatarClassName: "bg-blue-500",
  },
  {
    id: "youssef-kamal",
    name: "Youssef Kamal",
    initials: "YK",
    team: "Backend",
    role: "Student",
    avatarClassName: "bg-sky-500",
  },
  {
    id: "layla-mansour",
    name: "Layla Mansour",
    initials: "LM",
    team: "UI/UX",
    role: "Mentor",
    avatarClassName: "bg-amber-500",
  },
  {
    id: "karim-saeed",
    name: "Karim Saeed",
    initials: "KS",
    team: "Backend",
    role: "Student",
    avatarClassName: "bg-red-600",
  },
  {
    id: "nour-hassan",
    name: "Nour Hassan",
    initials: "NH",
    team: "UI/UX",
    role: "Student",
    avatarClassName: "bg-emerald-700",
  },
  {
    id: "hany-fathy",
    name: "Hany Fathy",
    initials: "HF",
    team: "Backend",
    role: "Mentor",
    avatarClassName: "bg-pink-500",
  },
  {
    id: "mariam-tarek",
    name: "Mariam Tarek",
    initials: "MT",
    team: "Frontend",
    role: "Student",
    avatarClassName: "bg-violet-600",
  },
  {
    id: "ahmed-samir",
    name: "Ahmed Samir",
    initials: "AS",
    team: "Backend",
    role: "Student",
    avatarClassName: "bg-teal-600",
  },
  {
    id: "farida-ali",
    name: "Farida Ali",
    initials: "FA",
    team: "UI/UX",
    role: "Student",
    avatarClassName: "bg-orange-700",
  },
];

/**
 * Monthly member figures mirror the supplied reference design.
 */
const MONTHLY_MEMBER_STATS: readonly ReportMemberStats[] = [
  {
    attendedSessions: 20,
    scheduledSessions: 20,
    punctualityPercent: 98,
    avgLatenessMin: 0,
    connectedHours: 76,
    scheduledHours: 80,
    leftEarly: 0,
  },
  {
    attendedSessions: 19,
    scheduledSessions: 20,
    punctualityPercent: 91,
    avgLatenessMin: 3,
    connectedHours: 74,
    scheduledHours: 80,
    leftEarly: 1,
  },
  {
    attendedSessions: 18,
    scheduledSessions: 20,
    punctualityPercent: 84,
    avgLatenessMin: 6,
    connectedHours: 72,
    scheduledHours: 80,
    leftEarly: 2,
  },
  {
    attendedSessions: 17,
    scheduledSessions: 20,
    punctualityPercent: 77,
    avgLatenessMin: 0,
    connectedHours: 70,
    scheduledHours: 80,
    leftEarly: 0,
  },
  {
    attendedSessions: 20,
    scheduledSessions: 20,
    punctualityPercent: 92,
    avgLatenessMin: 3,
    connectedHours: 68,
    scheduledHours: 80,
    leftEarly: 1,
  },
  {
    attendedSessions: 19,
    scheduledSessions: 20,
    punctualityPercent: 85,
    avgLatenessMin: 6,
    connectedHours: 66,
    scheduledHours: 80,
    leftEarly: 2,
  },
  {
    attendedSessions: 18,
    scheduledSessions: 20,
    punctualityPercent: 78,
    avgLatenessMin: 0,
    connectedHours: 64,
    scheduledHours: 80,
    leftEarly: 0,
  },
  {
    attendedSessions: 17,
    scheduledSessions: 20,
    punctualityPercent: 93,
    avgLatenessMin: 3,
    connectedHours: 76,
    scheduledHours: 80,
    leftEarly: 1,
  },
  {
    attendedSessions: 20,
    scheduledSessions: 20,
    punctualityPercent: 86,
    avgLatenessMin: 6,
    connectedHours: 74,
    scheduledHours: 80,
    leftEarly: 2,
  },
  {
    attendedSessions: 19,
    scheduledSessions: 20,
    punctualityPercent: 79,
    avgLatenessMin: 0,
    connectedHours: 72,
    scheduledHours: 80,
    leftEarly: 0,
  },
];

const WEEKLY_MEMBER_STATS: readonly ReportMemberStats[] = [
  {
    attendedSessions: 5,
    scheduledSessions: 5,
    punctualityPercent: 97,
    avgLatenessMin: 0,
    connectedHours: 19,
    scheduledHours: 20,
    leftEarly: 0,
  },
  {
    attendedSessions: 5,
    scheduledSessions: 5,
    punctualityPercent: 90,
    avgLatenessMin: 3,
    connectedHours: 18,
    scheduledHours: 20,
    leftEarly: 1,
  },
  {
    attendedSessions: 4,
    scheduledSessions: 5,
    punctualityPercent: 83,
    avgLatenessMin: 6,
    connectedHours: 18,
    scheduledHours: 20,
    leftEarly: 2,
  },
  {
    attendedSessions: 4,
    scheduledSessions: 5,
    punctualityPercent: 76,
    avgLatenessMin: 0,
    connectedHours: 17,
    scheduledHours: 20,
    leftEarly: 0,
  },
  {
    attendedSessions: 5,
    scheduledSessions: 5,
    punctualityPercent: 91,
    avgLatenessMin: 3,
    connectedHours: 17,
    scheduledHours: 20,
    leftEarly: 1,
  },
  {
    attendedSessions: 5,
    scheduledSessions: 5,
    punctualityPercent: 84,
    avgLatenessMin: 6,
    connectedHours: 16,
    scheduledHours: 20,
    leftEarly: 2,
  },
  {
    attendedSessions: 4,
    scheduledSessions: 5,
    punctualityPercent: 77,
    avgLatenessMin: 0,
    connectedHours: 16,
    scheduledHours: 20,
    leftEarly: 0,
  },
  {
    attendedSessions: 4,
    scheduledSessions: 5,
    punctualityPercent: 92,
    avgLatenessMin: 3,
    connectedHours: 19,
    scheduledHours: 20,
    leftEarly: 1,
  },
  {
    attendedSessions: 5,
    scheduledSessions: 5,
    punctualityPercent: 85,
    avgLatenessMin: 6,
    connectedHours: 18,
    scheduledHours: 20,
    leftEarly: 2,
  },
  {
    attendedSessions: 5,
    scheduledSessions: 5,
    punctualityPercent: 78,
    avgLatenessMin: 0,
    connectedHours: 18,
    scheduledHours: 20,
    leftEarly: 0,
  },
];

const DAILY_MEMBER_STATS: readonly ReportMemberStats[] = [
  {
    attendedSessions: 4,
    scheduledSessions: 4,
    punctualityPercent: 97,
    avgLatenessMin: 0,
    connectedHours: 15,
    scheduledHours: 16,
    leftEarly: 0,
  },
  {
    attendedSessions: 4,
    scheduledSessions: 4,
    punctualityPercent: 92,
    avgLatenessMin: 2,
    connectedHours: 15,
    scheduledHours: 16,
    leftEarly: 1,
  },
  {
    attendedSessions: 3,
    scheduledSessions: 4,
    punctualityPercent: 85,
    avgLatenessMin: 5,
    connectedHours: 14,
    scheduledHours: 16,
    leftEarly: 1,
  },
  {
    attendedSessions: 4,
    scheduledSessions: 4,
    punctualityPercent: 80,
    avgLatenessMin: 0,
    connectedHours: 14,
    scheduledHours: 16,
    leftEarly: 0,
  },
  {
    attendedSessions: 4,
    scheduledSessions: 4,
    punctualityPercent: 93,
    avgLatenessMin: 2,
    connectedHours: 13,
    scheduledHours: 16,
    leftEarly: 1,
  },
  {
    attendedSessions: 4,
    scheduledSessions: 4,
    punctualityPercent: 86,
    avgLatenessMin: 5,
    connectedHours: 13,
    scheduledHours: 16,
    leftEarly: 1,
  },
  {
    attendedSessions: 3,
    scheduledSessions: 4,
    punctualityPercent: 79,
    avgLatenessMin: 0,
    connectedHours: 12,
    scheduledHours: 16,
    leftEarly: 0,
  },
  {
    attendedSessions: 4,
    scheduledSessions: 4,
    punctualityPercent: 94,
    avgLatenessMin: 2,
    connectedHours: 15,
    scheduledHours: 16,
    leftEarly: 1,
  },
  {
    attendedSessions: 4,
    scheduledSessions: 4,
    punctualityPercent: 87,
    avgLatenessMin: 5,
    connectedHours: 15,
    scheduledHours: 16,
    leftEarly: 1,
  },
  {
    attendedSessions: 4,
    scheduledSessions: 4,
    punctualityPercent: 81,
    avgLatenessMin: 0,
    connectedHours: 14,
    scheduledHours: 16,
    leftEarly: 0,
  },
];

function buildMemberRows(
  stats: readonly ReportMemberStats[],
): ReportMemberRow[] {
  return MEMBER_PROFILES.map((profile, index) => ({
    ...profile,
    ...stats[index],
  }));
}

export const REPORTS_DEMO_DATA: Record<ReportPeriod, ReportPeriodDataset> = {
  daily: {
    hours: {
      axisMaxHours: 3,
      points: [
        { label: "Mon", scheduledHours: 2.0, verifiedConnectedHours: 2.1 },
        { label: "Tue", scheduledHours: 2.4, verifiedConnectedHours: 2.6 },
        { label: "Wed", scheduledHours: 2.2, verifiedConnectedHours: 2.3 },
        { label: "Thu", scheduledHours: 1.9, verifiedConnectedHours: 2.0 },
        { label: "Fri", scheduledHours: 2.1, verifiedConnectedHours: 2.2 },
      ],
    },
    punctuality: {
      axisMinPercent: 60,
      axisMaxPercent: 100,
      points: [
        { label: "8 AM", punctualityPercent: 95 },
        { label: "9 AM", punctualityPercent: 92 },
        { label: "10 AM", punctualityPercent: 93 },
        { label: "11 AM", punctualityPercent: 90 },
        { label: "12 PM", punctualityPercent: 91 },
        { label: "1 PM", punctualityPercent: 89 },
        { label: "2 PM", punctualityPercent: 90 },
        { label: "3 PM", punctualityPercent: 87 },
        { label: "4 PM", punctualityPercent: 88 },
        { label: "5 PM", punctualityPercent: 86 },
        { label: "6 PM", punctualityPercent: 85 },
        { label: "7 PM", punctualityPercent: 84 },
      ],
    },
    members: buildMemberRows(DAILY_MEMBER_STATS),
  },
  weekly: {
    hours: {
      axisMaxHours: 8,
      points: [
        { label: "Week 1", scheduledHours: 5.4, verifiedConnectedHours: 5.8 },
        { label: "Week 2", scheduledHours: 6.0, verifiedConnectedHours: 6.4 },
        { label: "Week 3", scheduledHours: 5.8, verifiedConnectedHours: 6.1 },
        { label: "Week 4", scheduledHours: 5.2, verifiedConnectedHours: 5.5 },
        { label: "Week 5", scheduledHours: 5.5, verifiedConnectedHours: 5.7 },
      ],
    },
    punctuality: {
      axisMinPercent: 60,
      axisMaxPercent: 100,
      points: [
        { label: "W1", punctualityPercent: 92 },
        { label: "W2", punctualityPercent: 89 },
        { label: "W3", punctualityPercent: 90 },
        { label: "W4", punctualityPercent: 87 },
        { label: "W5", punctualityPercent: 88 },
        { label: "W6", punctualityPercent: 85 },
        { label: "W7", punctualityPercent: 84 },
        { label: "W8", punctualityPercent: 82 },
      ],
    },
    members: buildMemberRows(WEEKLY_MEMBER_STATS),
  },
  monthly: {
    hours: {
      axisMaxHours: 20,
      points: [
        { label: "Week 1", scheduledHours: 15.6, verifiedConnectedHours: 16.5 },
        { label: "Week 2", scheduledHours: 18.2, verifiedConnectedHours: 19.3 },
        { label: "Week 3", scheduledHours: 17.5, verifiedConnectedHours: 18.2 },
        { label: "Week 4", scheduledHours: 15.0, verifiedConnectedHours: 16.2 },
        { label: "Week 5", scheduledHours: 15.9, verifiedConnectedHours: 16.4 },
      ],
    },
    punctuality: {
      axisMinPercent: 60,
      axisMaxPercent: 100,
      points: [
        { label: "Jan", punctualityPercent: 89 },
        { label: "Feb", punctualityPercent: 84 },
        { label: "Mar", punctualityPercent: 86 },
        { label: "Apr", punctualityPercent: 81 },
        { label: "May", punctualityPercent: 82 },
        { label: "Jun", punctualityPercent: 78 },
        { label: "Jul", punctualityPercent: 79 },
        { label: "Aug", punctualityPercent: 75 },
        { label: "Sep", punctualityPercent: 76 },
        { label: "Oct", punctualityPercent: 71 },
        { label: "Nov", punctualityPercent: 70 },
        { label: "Dec", punctualityPercent: 69 },
      ],
    },
    members: buildMemberRows(MONTHLY_MEMBER_STATS),
  },
};
