import {
  ATTENDANCE_STATUSES,
  CORRECTION_REQUEST_STATUSES,
  type AttendanceActorRef,
  type AttendanceCorrectionRecord,
  type AttendanceDashboardRaw,
  type AttendanceExportResult,
  type AttendanceListResult,
  type AttendanceSessionRecord,
  type AttendanceStatus,
  type AttendanceSummaryPeriod,
  type CorrectionRequestAttendanceRef,
  type CorrectionRequestRecord,
  type CorrectionRequestsListResult,
  type CorrectionRequestsQuery,
  type CorrectionRequestStatus,
  type CreateAttendanceCorrectionPayload,
  type CreateCorrectionRequestPayload,
  type DismissCorrectionRequestPayload,
} from "@/features/attendance/types/attendance.types";
import type {
  AuthTeam,
  MembershipStatus,
  OrgRole,
} from "@/features/auth/types/auth";
import {
  isMembershipStatus,
  isOrgRole,
  type MemberRecord,
} from "@/features/members/api/members-api";
import type {
  PaginationLinks,
  PaginationMeta,
  ScheduledSessionRecord,
  ScheduledSessionState,
} from "@/features/schedules/api/schedules-api";
import type {
  RoomPrivacy,
  WorkspaceRect,
  WorkspaceRoom,
} from "@/features/workspaces/api/workspaces-api";
import { apiRequest } from "@/lib/api/client";
import { API_BASE_URL } from "@/lib/api/config";
import { ApiError } from "@/lib/api/errors";

const SCHEDULED_SESSION_STATES: ReadonlySet<string> = new Set([
  "scheduled",
  "excused",
  "cancelled",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value : null;
}

function asRawString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function asFiniteNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  return null;
}

function asNonNegativeInteger(value: unknown): number | null {
  const num = asFiniteNumber(value);

  return num !== null && num >= 0 ? Math.floor(num) : null;
}

function asBoolean(value: unknown): boolean {
  return value === true;
}

function asAttendanceStatus(value: unknown): AttendanceStatus | null {
  return typeof value === "string" &&
    (ATTENDANCE_STATUSES as readonly string[]).includes(value)
    ? (value as AttendanceStatus)
    : null;
}

function asCorrectionRequestStatus(
  value: unknown,
): CorrectionRequestStatus | null {
  return typeof value === "string" &&
    (CORRECTION_REQUEST_STATUSES as readonly string[]).includes(value)
    ? (value as CorrectionRequestStatus)
    : null;
}

function normalizeTeamRef(raw: unknown): AuthTeam | null {
  if (!isRecord(raw)) {
    return null;
  }

  const id = asString(raw.id);
  const name = asRawString(raw.name);

  if (!id || name === null) {
    return null;
  }

  return { id, name };
}

function normalizeMember(raw: unknown): MemberRecord | null {
  if (!isRecord(raw)) {
    return null;
  }

  const id = asString(raw.id);

  if (!id) {
    return null;
  }

  const role: OrgRole = isOrgRole(raw.role) ? raw.role : "student";
  const status: MembershipStatus = isMembershipStatus(raw.status)
    ? raw.status
    : "active";

  const rawUser = isRecord(raw.user) ? raw.user : null;
  const userId = rawUser ? asString(rawUser.id) : null;
  const userName = rawUser ? asRawString(rawUser.name) : null;
  const userPhone = rawUser ? (asRawString(rawUser.phone) ?? "") : "";

  const teams = Array.isArray(raw.teams)
    ? raw.teams
        .map(normalizeTeamRef)
        .filter((team): team is AuthTeam => team !== null)
    : null;

  return {
    id,
    role,
    status,
    user:
      userId || userName !== null
        ? {
            id: userId ?? "",
            name: userName ?? "",
            phone: userPhone,
          }
        : null,
    teams,
    mentors: asRawString(raw.mentors),
    last_seen_at: asRawString(raw.last_seen_at),
    sessions_revoked_at: asRawString(raw.sessions_revoked_at),
    created_at: asRawString(raw.created_at),
  };
}

function normalizeRoom(raw: unknown): WorkspaceRoom | null {
  if (!isRecord(raw)) {
    return null;
  }

  const id = asString(raw.id);

  if (!id) {
    return null;
  }

  const privacy: RoomPrivacy =
    raw.privacy === "private" ? "private" : "public";
  const rawBounds = isRecord(raw.bounds) ? raw.bounds : null;
  const bounds: WorkspaceRect | null = rawBounds
    ? {
        x: asFiniteNumber(rawBounds.x) ?? 0,
        y: asFiniteNumber(rawBounds.y) ?? 0,
        w: asFiniteNumber(rawBounds.w) ?? 0,
        h: asFiniteNumber(rawBounds.h) ?? 0,
      }
    : null;

  return {
    id,
    name: asRawString(raw.name) ?? "",
    privacy,
    guests_allowed: asBoolean(raw.guests_allowed),
    bounds,
    floor: asRawString(raw.floor),
    microphone_allowed: asBoolean(raw.microphone_allowed),
    camera_allowed: asBoolean(raw.camera_allowed),
    screen_share_allowed: asBoolean(raw.screen_share_allowed),
    recording_allowed: asBoolean(raw.recording_allowed),
    members: [],
    created_at: asRawString(raw.created_at),
  };
}

function normalizeScheduledSession(
  raw: unknown,
): ScheduledSessionRecord | null {
  if (!isRecord(raw)) {
    return null;
  }

  const id = asString(raw.id);

  if (!id) {
    return null;
  }

  const state: ScheduledSessionState =
    typeof raw.state === "string" && SCHEDULED_SESSION_STATES.has(raw.state)
      ? (raw.state as ScheduledSessionState)
      : "scheduled";

  return {
    id,
    schedule_id: asRawString(raw.schedule_id) ?? "",
    membership: normalizeMember(raw.membership),
    room: normalizeRoom(raw.room),
    local_date: asRawString(raw.local_date) ?? "",
    starts_at: asRawString(raw.starts_at) ?? "",
    ends_at: asRawString(raw.ends_at) ?? "",
    timezone: asRawString(raw.timezone),
    policy: isRecord(raw.policy) ? raw.policy : null,
    state,
    exception_id: asRawString(raw.exception_id),
    recordings: [],
  };
}

function normalizeActorRef(raw: unknown): AttendanceActorRef | null {
  if (!isRecord(raw)) {
    return null;
  }

  const id = asString(raw.id);

  if (!id) {
    return null;
  }

  return {
    id,
    name: asRawString(raw.name) ?? "",
    role: asRawString(raw.role),
  };
}

function normalizeCorrectionRecord(
  raw: unknown,
): AttendanceCorrectionRecord | null {
  if (!isRecord(raw)) {
    return null;
  }

  const id = asString(raw.id);
  const status = asAttendanceStatus(raw.status);

  if (!id || !status) {
    return null;
  }

  return {
    id,
    status,
    counted_late_seconds: asNonNegativeInteger(raw.counted_late_seconds),
    reason: asRawString(raw.reason),
    before: isRecord(raw.before) ? raw.before : null,
    corrected_by: normalizeActorRef(raw.corrected_by),
    created_at: asRawString(raw.created_at),
  };
}

function normalizeAttendanceSession(
  raw: unknown,
): AttendanceSessionRecord | null {
  if (!isRecord(raw)) {
    return null;
  }

  const id = asString(raw.id);

  if (!id) {
    return null;
  }

  const corrections = Array.isArray(raw.corrections)
    ? raw.corrections
        .map(normalizeCorrectionRecord)
        .filter((item): item is AttendanceCorrectionRecord => item !== null)
    : [];

  const events = Array.isArray(raw.events) ? raw.events : [];

  return {
    id,
    scheduled_session: normalizeScheduledSession(raw.scheduled_session),
    membership: normalizeMember(raw.membership),
    status: asAttendanceStatus(raw.status),
    counted_late_seconds: asNonNegativeInteger(raw.counted_late_seconds),
    calculated_status: asAttendanceStatus(raw.calculated_status),
    calculated_counted_late_seconds: asNonNegativeInteger(
      raw.calculated_counted_late_seconds,
    ),
    raw_late_seconds: asNonNegativeInteger(raw.raw_late_seconds),
    first_join_at: asRawString(raw.first_join_at),
    last_leave_at: asRawString(raw.last_leave_at),
    connected_seconds: asNonNegativeInteger(raw.connected_seconds),
    disconnected_seconds: asNonNegativeInteger(raw.disconnected_seconds),
    break_seconds: asNonNegativeInteger(raw.break_seconds),
    idle_seconds: asNonNegativeInteger(raw.idle_seconds),
    audio_seconds: asNonNegativeInteger(raw.audio_seconds),
    video_seconds: asNonNegativeInteger(raw.video_seconds),
    early_leave_seconds: asNonNegativeInteger(raw.early_leave_seconds),
    disconnect_count: asNonNegativeInteger(raw.disconnect_count),
    finalized_at: asRawString(raw.finalized_at),
    corrected: asBoolean(raw.corrected),
    corrections,
    events,
  };
}

function normalizeCorrectionRequestAttendance(
  raw: unknown,
): CorrectionRequestAttendanceRef | null {
  if (!isRecord(raw)) {
    return null;
  }

  const id = asString(raw.id);

  if (!id) {
    return null;
  }

  return {
    id,
    membership: normalizeActorRef(raw.membership),
    schedule_name: asRawString(raw.schedule_name),
    local_date: asRawString(raw.local_date),
    starts_at: asRawString(raw.starts_at),
    ends_at: asRawString(raw.ends_at),
    timezone: asRawString(raw.timezone),
    status: asAttendanceStatus(raw.status),
  };
}

function normalizeCorrectionRequest(
  raw: unknown,
): CorrectionRequestRecord | null {
  if (!isRecord(raw)) {
    return null;
  }

  const id = asString(raw.id);

  if (!id) {
    return null;
  }

  const status = asCorrectionRequestStatus(raw.status) ?? "pending";

  return {
    id,
    kind: asRawString(raw.kind),
    status,
    reason: asRawString(raw.reason),
    requested_by: normalizeActorRef(raw.requested_by),
    attendance: normalizeCorrectionRequestAttendance(raw.attendance),
    created_at: asRawString(raw.created_at),
    resolved_at: asRawString(raw.resolved_at),
  };
}

function normalizePaginationMeta(
  rawMeta: unknown,
  itemCount: number,
): PaginationMeta | null {
  if (!isRecord(rawMeta)) {
    return null;
  }

  const total = asNonNegativeInteger(rawMeta.total) ?? itemCount;
  const currentPage = Math.max(1, asNonNegativeInteger(rawMeta.current_page) ?? 1);
  const lastPage = Math.max(1, asNonNegativeInteger(rawMeta.last_page) ?? 1);

  return {
    currentPage,
    lastPage,
    perPage: asNonNegativeInteger(rawMeta.per_page),
    total,
    from: asFiniteNumber(rawMeta.from),
    to: asFiniteNumber(rawMeta.to),
  };
}

function normalizePaginationLinks(rawLinks: unknown): PaginationLinks | null {
  if (!isRecord(rawLinks)) {
    return null;
  }

  return {
    first: asRawString(rawLinks.first),
    last: asRawString(rawLinks.last),
    prev: asRawString(rawLinks.prev),
    next: asRawString(rawLinks.next),
  };
}

function getOrganizationBasePath(organizationId: string): string {
  return `/orgs/${encodeURIComponent(organizationId)}`;
}

function buildQueryString(
  params: Readonly<Record<string, string | undefined>>,
): string {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string" && value.length > 0) {
      searchParams.set(key, value);
    }
  }

  const queryString = searchParams.toString();

  return queryString.length > 0 ? `?${queryString}` : "";
}

function extractFilenameFromDisposition(
  headerValue: string | null,
  fallback: string,
): string {
  if (!headerValue) {
    return fallback;
  }

  const utf8Match = /filename\*=UTF-8''([^;]+)/i.exec(headerValue);

  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1].trim());
    } catch {
      return utf8Match[1].trim();
    }
  }

  const plainMatch = /filename="?([^";]+)"?/i.exec(headerValue);

  if (plainMatch?.[1]) {
    return plainMatch[1].trim();
  }

  return fallback;
}

function getAcceptLanguage(): string {
  if (typeof document === "undefined") {
    return "en";
  }

  return document.documentElement.lang === "ar" ? "ar" : "en";
}

/**
 * `GET /orgs/{organization}/attendance`
 * Note: The Postman collection documents no query parameters for this endpoint
 * and uses a placeholder `string[]` example response. Items matching the
 * documented `AttendanceSessionResource` shape are normalized strictly.
 */
export async function getAttendanceList(
  organizationId: string,
): Promise<AttendanceListResult> {
  const response = await apiRequest<unknown>(
    `${getOrganizationBasePath(organizationId)}/attendance`,
  );

  if (!isRecord(response)) {
    return { items: [], meta: null, links: null };
  }

  const items = Array.isArray(response.data)
    ? response.data
        .map(normalizeAttendanceSession)
        .filter((item): item is AttendanceSessionRecord => item !== null)
    : [];

  return {
    items,
    meta: normalizePaginationMeta(response.meta, items.length),
    links: normalizePaginationLinks(response.links),
  };
}

/**
 * `GET /orgs/{organization}/attendance/{attendanceSession}`
 */
export async function getAttendanceDetail(
  organizationId: string,
  attendanceSessionId: string,
): Promise<AttendanceSessionRecord> {
  const response = await apiRequest<unknown>(
    `${getOrganizationBasePath(organizationId)}/attendance/${encodeURIComponent(attendanceSessionId)}`,
  );

  const rawData = isRecord(response) ? response.data : null;
  const record = normalizeAttendanceSession(rawData);

  if (!record) {
    throw new ApiError(500, "Attendance record response was invalid.");
  }

  return record;
}

/**
 * `GET /orgs/{organization}/attendance/dashboard`
 * Exported strictly matching the documented contract. Detailed metric fields
 * inside `totals`, `teams`, and `days` are undocumented in Postman.
 */
export async function getAttendanceDashboard(
  organizationId: string,
): Promise<AttendanceDashboardRaw> {
  const response = await apiRequest<unknown>(
    `${getOrganizationBasePath(organizationId)}/attendance/dashboard`,
  );

  const data = isRecord(response) && isRecord(response.data) ? response.data : {};

  return {
    from: asRawString(data.from),
    to: asRawString(data.to),
    totals: data.totals ?? null,
    teams: Array.isArray(data.teams)
      ? data.teams.filter(
          (item): item is { id: string; name: string; [key: string]: unknown } =>
            isRecord(item) &&
            typeof item.id === "string" &&
            typeof item.name === "string",
        )
      : [],
    days: Array.isArray(data.days)
      ? data.days.filter(
          (item): item is { date: string; [key: string]: unknown } =>
            isRecord(item) && typeof item.date === "string",
        )
      : [],
  };
}

/**
 * `GET /orgs/{organization}/attendance/summary`
 * Only `period` is documented in Postman; the response item shape is undocumented.
 */
export async function getAttendanceSummary(
  organizationId: string,
  period?: AttendanceSummaryPeriod | null,
): Promise<unknown[]> {
  const queryString = buildQueryString({
    period: period ?? undefined,
  });

  const response = await apiRequest<unknown>(
    `${getOrganizationBasePath(organizationId)}/attendance/summary${queryString}`,
  );

  if (isRecord(response) && Array.isArray(response.data)) {
    return response.data;
  }

  return [];
}

/**
 * `POST /orgs/{organization}/attendance/{attendanceSession}/corrections`
 */
export async function createAttendanceCorrection(
  organizationId: string,
  attendanceSessionId: string,
  payload: CreateAttendanceCorrectionPayload,
): Promise<AttendanceSessionRecord> {
  const body: Record<string, unknown> = {
    status: payload.status,
    reason: payload.reason.trim(),
  };

  if (payload.counted_late_minutes !== undefined) {
    body.counted_late_minutes = payload.counted_late_minutes;
  }

  const response = await apiRequest<unknown>(
    `${getOrganizationBasePath(organizationId)}/attendance/${encodeURIComponent(attendanceSessionId)}/corrections`,
    {
      method: "POST",
      body,
    },
  );

  const rawData = isRecord(response) ? response.data : null;
  const record = normalizeAttendanceSession(rawData);

  if (!record) {
    throw new ApiError(500, "Correction response was invalid.");
  }

  return record;
}

/**
 * `GET /orgs/{organization}/correction-requests`
 */
export async function getCorrectionRequests(
  organizationId: string,
  query: CorrectionRequestsQuery = {},
): Promise<CorrectionRequestsListResult> {
  const queryString = buildQueryString({
    status: query.status ?? undefined,
    attendance_session_id: query.attendanceSessionId ?? undefined,
  });

  const response = await apiRequest<unknown>(
    `${getOrganizationBasePath(organizationId)}/correction-requests${queryString}`,
  );

  if (!isRecord(response)) {
    return { items: [], meta: null, links: null };
  }

  const items = Array.isArray(response.data)
    ? response.data
        .map(normalizeCorrectionRequest)
        .filter((item): item is CorrectionRequestRecord => item !== null)
    : [];

  return {
    items,
    meta: normalizePaginationMeta(response.meta, items.length),
    links: normalizePaginationLinks(response.links),
  };
}

/**
 * `POST /orgs/{organization}/correction-requests`
 */
export async function createCorrectionRequest(
  organizationId: string,
  payload: CreateCorrectionRequestPayload,
): Promise<CorrectionRequestRecord> {
  const response = await apiRequest<unknown>(
    `${getOrganizationBasePath(organizationId)}/correction-requests`,
    {
      method: "POST",
      body: {
        attendance_session_id: payload.attendance_session_id,
        reason: payload.reason.trim(),
      },
    },
  );

  const rawData = isRecord(response) ? response.data : null;
  const record = normalizeCorrectionRequest(rawData);

  if (!record) {
    throw new ApiError(500, "Review request response was invalid.");
  }

  return record;
}

/**
 * `POST /orgs/{organization}/correction-requests/{correctionRequest}/dismiss`
 */
export async function dismissCorrectionRequest(
  organizationId: string,
  correctionRequestId: string,
  payload: DismissCorrectionRequestPayload = {},
): Promise<CorrectionRequestRecord> {
  const trimmedReason = payload.reason?.trim() ?? "";

  const response = await apiRequest<unknown>(
    `${getOrganizationBasePath(organizationId)}/correction-requests/${encodeURIComponent(correctionRequestId)}/dismiss`,
    {
      method: "POST",
      body: {
        reason: trimmedReason.length > 0 ? trimmedReason : null,
      },
    },
  );

  const rawData = isRecord(response) ? response.data : null;
  const record = normalizeCorrectionRequest(rawData);

  if (!record) {
    throw new ApiError(500, "Dismiss response was invalid.");
  }

  return record;
}

/**
 * `GET /orgs/{organization}/attendance/export`
 * Streams the documented CSV file response directly using the same origin API
 * base URL and Sanctum cookie session as `apiRequest`.
 */
export async function exportAttendanceCsv(
  organizationId: string,
): Promise<AttendanceExportResult> {
  const response = await fetch(
    `${API_BASE_URL}${getOrganizationBasePath(organizationId)}/attendance/export`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      headers: {
        Accept: "text/csv, application/json",
        "Accept-Language": getAcceptLanguage(),
      },
    },
  );

  if (!response.ok) {
    let message = response.statusText || "Failed to export attendance CSV.";

    try {
      const payload = (await response.json()) as { message?: unknown };

      if (
        typeof payload?.message === "string" &&
        payload.message.trim().length > 0
      ) {
        message = payload.message;
      }
    } catch {
      // Response may be empty or plain text; keep status text fallback.
    }

    throw new ApiError(
      response.status,
      message,
      {},
      response.headers.get("x-request-id"),
    );
  }

  const blob = await response.blob();
  const filename = extractFilenameFromDisposition(
    response.headers.get("content-disposition"),
    "cirvo-attendance.csv",
  );

  return { blob, filename };
}
