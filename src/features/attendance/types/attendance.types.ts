import type { MemberRecord } from "@/features/members/api/members-api";
import type {
  PaginationLinks,
  PaginationMeta,
  ScheduledSessionRecord,
} from "@/features/schedules/api/schedules-api";

export const ATTENDANCE_STATUSES = [
  "on_time",
  "late",
  "absent",
  "partial",
  "excused",
  "pending_review",
] as const;

export type AttendanceStatus = (typeof ATTENDANCE_STATUSES)[number];

/**
 * Statuses accepted by `POST /orgs/{organization}/attendance/{attendanceSession}/corrections`.
 * `pending_review` is intentionally excluded because the API does not allow setting it manually.
 */
export const ATTENDANCE_CORRECTION_STATUSES = [
  "on_time",
  "late",
  "absent",
  "partial",
  "excused",
] as const;

export type AttendanceCorrectionStatus =
  (typeof ATTENDANCE_CORRECTION_STATUSES)[number];

export const CORRECTION_REQUEST_STATUSES = [
  "pending",
  "applied",
  "dismissed",
] as const;

export type CorrectionRequestStatus =
  (typeof CORRECTION_REQUEST_STATUSES)[number];

export const ATTENDANCE_SUMMARY_PERIODS = ["day", "week", "month"] as const;

export type AttendanceSummaryPeriod =
  (typeof ATTENDANCE_SUMMARY_PERIODS)[number];

export interface AttendanceActorRef {
  id: string;
  name: string;
  role?: string | null;
}

export interface AttendanceCorrectionRecord {
  id: string;
  status: AttendanceStatus;
  counted_late_seconds: number | null;
  reason: string | null;
  before: Record<string, unknown> | null;
  corrected_by: AttendanceActorRef | null;
  created_at: string | null;
}

/**
 * Normalized shape of the documented `AttendanceSessionResource`.
 * Note: `events` is documented only as a placeholder string in the Postman
 * OpenAPI export, so unknown items are preserved without inventing a rigid schema.
 */
export interface AttendanceSessionRecord {
  id: string;
  scheduled_session: ScheduledSessionRecord | null;
  membership: MemberRecord | null;
  status: AttendanceStatus | null;
  counted_late_seconds: number | null;
  calculated_status: AttendanceStatus | null;
  calculated_counted_late_seconds: number | null;
  raw_late_seconds: number | null;
  first_join_at: string | null;
  last_leave_at: string | null;
  connected_seconds: number | null;
  disconnected_seconds: number | null;
  break_seconds: number | null;
  idle_seconds: number | null;
  audio_seconds: number | null;
  video_seconds: number | null;
  early_leave_seconds: number | null;
  disconnect_count: number | null;
  finalized_at: string | null;
  corrected: boolean;
  corrections: AttendanceCorrectionRecord[];
  events: unknown[];
}

export interface AttendanceListResult {
  items: AttendanceSessionRecord[];
  meta: PaginationMeta | null;
  links: PaginationLinks | null;
}

export interface CorrectionRequestAttendanceRef {
  id: string;
  membership: AttendanceActorRef | null;
  schedule_name: string | null;
  local_date: string | null;
  starts_at: string | null;
  ends_at: string | null;
  timezone: string | null;
  status: AttendanceStatus | null;
}

/**
 * Normalized shape of the response returned by
 * `POST /orgs/{organization}/correction-requests` and
 * `POST /orgs/{organization}/correction-requests/{correctionRequest}/dismiss`.
 */
export interface CorrectionRequestRecord {
  id: string;
  kind: string | null;
  status: CorrectionRequestStatus;
  reason: string | null;
  requested_by: AttendanceActorRef | null;
  attendance: CorrectionRequestAttendanceRef | null;
  created_at: string | null;
  resolved_at: string | null;
}

export interface CorrectionRequestsListResult {
  items: CorrectionRequestRecord[];
  meta: PaginationMeta | null;
  links: PaginationLinks | null;
}

export interface CorrectionRequestsQuery {
  status?: CorrectionRequestStatus | null;
  attendanceSessionId?: string | null;
}

export interface CreateAttendanceCorrectionPayload {
  status: AttendanceCorrectionStatus;
  counted_late_minutes?: number | null;
  reason: string;
}

export interface CreateCorrectionRequestPayload {
  attendance_session_id: string;
  reason: string;
}

export interface DismissCorrectionRequestPayload {
  reason?: string | null;
}

/**
 * Raw shape documented for `GET /orgs/{organization}/attendance/dashboard`.
 * The Postman collection leaves `totals`, `teams` metrics, and `days` metrics
 * undocumented, so they are typed conservatively as unknown records/arrays.
 */
export interface AttendanceDashboardRaw {
  from: string | null;
  to: string | null;
  totals: unknown;
  teams: Array<{ id: string; name: string; [key: string]: unknown }>;
  days: Array<{ date: string; [key: string]: unknown }>;
}

export interface AttendanceExportResult {
  blob: Blob;
  filename: string;
}
