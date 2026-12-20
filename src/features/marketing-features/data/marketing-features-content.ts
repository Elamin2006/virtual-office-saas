import type { TranslationKey } from "@/i18n/translations";

export interface OfficeMember {
  initials: string;
  className: string;
}

export const VIRTUAL_OFFICE_MEMBERS = {
  lobby: [
    {
      initials: "SA",
      className: "bg-violet-300 text-violet-950 ring-2 ring-violet-100",
    },
    {
      initials: "OM",
      className: "bg-cyan-300 text-cyan-950 ring-2 ring-cyan-100",
    },
    {
      initials: "LK",
      className: "bg-blue-200 text-blue-950 ring-2 ring-blue-100",
    },
  ],
  lounge: [
    {
      initials: "HM",
      className:
        "border-2 border-dashed border-violet-400 bg-violet-50 text-violet-700",
    },
    {
      initials: "RJ",
      className: "bg-orange-200 text-orange-950 ring-2 ring-orange-100",
    },
    {
      initials: "AD",
      className: "bg-blue-200 text-blue-950 ring-2 ring-blue-100",
    },
  ],
  focus: [
    {
      initials: "TZ",
      className: "bg-cyan-200 text-cyan-950 ring-2 ring-cyan-100",
    },
    {
      initials: "MB",
      className: "bg-slate-200 text-slate-700 ring-2 ring-slate-100",
    },
  ],
} as const satisfies Record<string, readonly OfficeMember[]>;

export const VIRTUAL_OFFICE_ONLINE_AVATARS: readonly string[] = [
  "bg-violet-500",
  "bg-amber-700",
  "bg-blue-600",
  "bg-emerald-500",
  "bg-orange-500",
];

export interface AttendanceTimelineEvent {
  id: string;
  labelKey: TranslationKey;
  time: string;
  dotClass: string;
}

export const ATTENDANCE_TIMELINE: readonly AttendanceTimelineEvent[] = [
  {
    id: "joined",
    labelKey: "marketingFeatures.sixParts.attendance.events.joined",
    time: "6:07 PM",
    dotClass: "bg-emerald-500",
  },
  {
    id: "heartbeat",
    labelKey: "marketingFeatures.sixParts.attendance.events.heartbeat",
    time: "7:00 PM",
    dotClass: "bg-indigo-500",
  },
  {
    id: "disconnected",
    labelKey: "marketingFeatures.sixParts.attendance.events.disconnected",
    time: "7:20 PM",
    dotClass: "bg-rose-500",
  },
  {
    id: "reconnected",
    labelKey: "marketingFeatures.sixParts.attendance.events.reconnected",
    time: "7:22 PM",
    dotClass: "bg-blue-500",
  },
];

export const REPORT_BAR_HEIGHTS: readonly number[] = [
  28, 44, 56, 30, 58, 72, 86, 100,
];

export type ScheduleBarTone = "violet" | "sky" | "blue" | "teal" | "none";

export interface ScheduleDayBar {
  day: string;
  height: number;
  tone: ScheduleBarTone;
}

export const SCHEDULE_DAY_BARS: readonly ScheduleDayBar[] = [
  { day: "S", height: 58, tone: "violet" },
  { day: "S", height: 58, tone: "violet" },
  { day: "M", height: 26, tone: "sky" },
  { day: "T", height: 0, tone: "none" },
  { day: "W", height: 82, tone: "blue" },
  { day: "T", height: 82, tone: "blue" },
  { day: "F", height: 12, tone: "teal" },
];

export interface RecordingRow {
  id: string;
  titleKey: TranslationKey;
  statusKey: TranslationKey;
  statusClass: string;
  dotClass: string;
}

export const RECORDING_ROWS: readonly RecordingRow[] = [
  {
    id: "standup",
    titleKey: "marketingFeatures.sixParts.recordings.items.standup",
    statusKey: "marketingFeatures.sixParts.recordings.status.uploaded",
    statusClass: "bg-emerald-50 text-emerald-700",
    dotClass: "bg-emerald-500",
  },
  {
    id: "critique",
    titleKey: "marketingFeatures.sixParts.recordings.items.critique",
    statusKey: "marketingFeatures.sixParts.recordings.status.uploading",
    statusClass: "bg-blue-50 text-blue-700",
    dotClass: "bg-blue-500",
  },
];

export type AccessLinkRowId = "private" | "guest" | "passwordless";

export interface AccessLinkRow {
  id: AccessLinkRowId;
  labelKey: TranslationKey;
  metaKey: TranslationKey;
  iconClass: string;
}

export const ACCESS_LINK_ROWS: readonly AccessLinkRow[] = [
  {
    id: "private",
    labelKey: "marketingFeatures.sixParts.accessLinks.rows.private.label",
    metaKey: "marketingFeatures.sixParts.accessLinks.rows.private.meta",
    iconClass: "text-blue-600",
  },
  {
    id: "guest",
    labelKey: "marketingFeatures.sixParts.accessLinks.rows.guest.label",
    metaKey: "marketingFeatures.sixParts.accessLinks.rows.guest.meta",
    iconClass: "text-orange-600",
  },
  {
    id: "passwordless",
    labelKey: "marketingFeatures.sixParts.accessLinks.rows.passwordless.label",
    metaKey: "marketingFeatures.sixParts.accessLinks.rows.passwordless.meta",
    iconClass: "text-teal-600",
  },
];

export type DetailComparisonRowId =
  | "reconnects"
  | "verification"
  | "corrections"
  | "measured";

export interface DetailComparisonRow {
  id: DetailComparisonRowId;
  labelKey: TranslationKey;
  oldKey: TranslationKey;
  cirvoKey: TranslationKey;
}

export const DETAIL_COMPARISON_ROWS: readonly DetailComparisonRow[] = [
  {
    id: "reconnects",
    labelKey: "marketingFeatures.details.usual.reconnects.label",
    oldKey: "marketingFeatures.details.usual.reconnects.description",
    cirvoKey: "marketingFeatures.details.cirvo.reconnects",
  },
  {
    id: "verification",
    labelKey: "marketingFeatures.details.usual.verification.label",
    oldKey: "marketingFeatures.details.usual.verification.description",
    cirvoKey: "marketingFeatures.details.cirvo.verification",
  },
  {
    id: "corrections",
    labelKey: "marketingFeatures.details.usual.corrections.label",
    oldKey: "marketingFeatures.details.usual.corrections.description",
    cirvoKey: "marketingFeatures.details.cirvo.corrections",
  },
  {
    id: "measured",
    labelKey: "marketingFeatures.details.usual.measured.label",
    oldKey: "marketingFeatures.details.usual.measured.description",
    cirvoKey: "marketingFeatures.details.cirvo.measured",
  },
];
