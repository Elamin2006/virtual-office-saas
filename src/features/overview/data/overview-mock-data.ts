export type OverviewTeam = "All teams" | "Frontend" | "Backend" | "UI/UX";

export type AttendancePeriod = "Today" | "Yesterday";

export interface AttendanceRecord {
  status: "Late" | "Absent";
  name: string;
  initials: string;
  phone: string;
  tone: "orange" | "purple";
  team: Exclude<OverviewTeam, "All teams">;
}

export interface PunctualityDay {
  onTime: number;
  late: number;
  absent: number;
}

export interface ReviewItem {
  name: string;
  initials: string;
  status: "Pending review" | "Partial" | "Late" | "Absent";
  description: string;
  tone: "orange" | "purple" | "red" | "green";
  team: Exclude<OverviewTeam, "All teams">;
}

export interface OfficeMember {
  name: string;
  initials: string;
  location: string;
  tone: string;
  status: "online" | "busy";
  team: Exclude<OverviewTeam, "All teams">;
}

export interface TeamStat {
  name: Exclude<OverviewTeam, "All teams">;
  percentage: number;
  color: string;
}

export const OVERVIEW_TEAMS: OverviewTeam[] = [
  "All teams",
  "Frontend",
  "Backend",
  "UI/UX",
];

export const OVERVIEW_DATE = "2026-12-01";

export const ATTENDANCE_RECORDS: Record<AttendancePeriod, AttendanceRecord[]> =
  {
    Today: [
      {
        status: "Late",
        name: "Karim Saeed",
        initials: "KS",
        phone: "+1 202 555 0104",
        tone: "orange",
        team: "Frontend",
      },
      {
        status: "Absent",
        name: "Salma Reda",
        initials: "SR",
        phone: "+1 202 555 0105",
        tone: "purple",
        team: "Backend",
      },
    ],

    Yesterday: [
      {
        status: "Late",
        name: "Dina Fouad",
        initials: "DF",
        phone: "+1 202 555 0106",
        tone: "purple",
        team: "UI/UX",
      },
      {
        status: "Absent",
        name: "Karim Saeed",
        initials: "KS",
        phone: "+1 202 555 0104",
        tone: "orange",
        team: "Frontend",
      },
    ],
  };

export const PUNCTUALITY_DATA: PunctualityDay[] = [
  { onTime: 84, late: 12, absent: 4 },
  { onTime: 85, late: 11, absent: 4 },
  { onTime: 82, late: 13, absent: 5 },
  { onTime: 86, late: 10, absent: 4 },
  { onTime: 83, late: 12, absent: 5 },
  { onTime: 84, late: 11, absent: 5 },
  { onTime: 88, late: 9, absent: 3 },
  { onTime: 85, late: 11, absent: 4 },
  { onTime: 81, late: 13, absent: 6 },
  { onTime: 86, late: 10, absent: 4 },
  { onTime: 85, late: 11, absent: 4 },
  { onTime: 82, late: 12, absent: 6 },
  { onTime: 87, late: 9, absent: 4 },
  { onTime: 84, late: 11, absent: 5 },
];

export const REVIEW_ITEMS: ReviewItem[] = [
  {
    name: "Laila Mansour",
    initials: "LM",
    status: "Pending review",
    description: "Reconnected 4 times · 2h 30m confirmed",
    tone: "orange",
    team: "Frontend",
  },
  {
    name: "Dina Fouad",
    initials: "DF",
    status: "Partial",
    description: "Left 1h 40m early",
    tone: "purple",
    team: "UI/UX",
  },
  {
    name: "Karim Saeed",
    initials: "KS",
    status: "Late",
    description: "Joined 15 min late, asked for correction",
    tone: "red",
    team: "Frontend",
  },
  {
    name: "Salma Reda",
    initials: "SR",
    status: "Absent",
    description: "No join yet · window ends 10:30 PM",
    tone: "green",
    team: "Backend",
  },
];

export const OFFICE_MEMBERS: OfficeMember[] = [
  {
    name: "Omar Haddad",
    initials: "OH",
    location: "Studio A · In a conversation",
    tone: "purple",
    status: "busy",
    team: "Frontend",
  },
  {
    name: "Sara Nabil",
    initials: "SN",
    location: "Mentor desks · Available",
    tone: "blue",
    status: "online",
    team: "Frontend",
  },
  {
    name: "Youssef Kamal",
    initials: "YK",
    location: "Lounge · Available",
    tone: "cyan",
    status: "online",
    team: "Backend",
  },
  {
    name: "Nour Hassan",
    initials: "NH",
    location: "Lobby · In a conversation",
    tone: "green",
    status: "busy",
    team: "Backend",
  },
  {
    name: "Hany Fathy",
    initials: "HF",
    location: "Studio A · Available",
    tone: "teal",
    status: "online",
    team: "UI/UX",
  },
  {
    name: "Farida Aly",
    initials: "FA",
    location: "Mentor desks · Available",
    tone: "orange",
    status: "online",
    team: "UI/UX",
  },
];

export const TEAM_STATS: TeamStat[] = [
  {
    name: "Frontend",
    percentage: 94,
    color: "bg-violet-500",
  },
  {
    name: "Backend",
    percentage: 87,
    color: "bg-blue-500",
  },
  {
    name: "UI/UX",
    percentage: 91,
    color: "bg-cyan-500",
  },
];

export const AVATAR_COLORS: Record<string, string> = {
  orange: "bg-orange-100 text-orange-800",
  purple: "bg-violet-100 text-violet-700",
  blue: "bg-blue-100 text-blue-700",
  cyan: "bg-cyan-100 text-cyan-700",
  green: "bg-emerald-100 text-emerald-800",
  teal: "bg-teal-100 text-teal-800",
  red: "bg-red-100 text-red-800",
};

export const REVIEW_STATUS_COLORS: Record<string, string> = {
  orange: "bg-orange-50 text-orange-800",
  purple: "bg-violet-50 text-violet-800",
  red: "bg-red-50 text-red-700",
  green: "bg-emerald-50 text-emerald-800",
};

export const REVIEW_STATUS_DOT_COLORS: Record<string, string> = {
  orange: "bg-orange-600",
  purple: "bg-violet-600",
  red: "bg-red-600",
  green: "bg-emerald-600",
};
