import type {
  AuthTeam,
  MembershipStatus,
  OrgRole,
} from "@/features/auth/types/auth";
import type {
  DashboardRecording,
  DashboardTeam,
  RecordingStatus,
  UploadStatus,
} from "@/features/dashboard/api/dashboard-api";
import {
  isMembershipStatus,
  isOrgRole,
  type MemberRecord,
} from "@/features/members/api/members-api";
import type {
  RoomPrivacy,
  WorkspaceRect,
  WorkspaceRoom,
} from "@/features/workspaces/api/workspaces-api";
import { apiRequest } from "@/lib/api/client";

export const SCHEDULE_KINDS = ["weekly", "one_off"] as const;
export type ScheduleKind = (typeof SCHEDULE_KINDS)[number];

export const EXCEPTION_KINDS = ["holiday", "leave", "absence"] as const;
export type ExceptionKind = (typeof EXCEPTION_KINDS)[number];

export const SCHEDULED_SESSION_STATES = [
  "scheduled",
  "excused",
  "cancelled",
] as const;
export type ScheduledSessionState = (typeof SCHEDULED_SESSION_STATES)[number];

export interface ScheduleBreak {
  start: string;
  end: string;
}

export interface ScheduleTeam extends DashboardTeam {
  members?: MemberRecord[] | null;
}

export interface ScheduleRecord {
  id: string;
  name: string;
  kind: ScheduleKind;
  membership: MemberRecord | null;
  team: ScheduleTeam | null;
  room: WorkspaceRoom | null;
  days: number[];
  starts_on: string;
  ends_on: string | null;
  start_time: string;
  end_time: string;
  timezone: string | null;
  grace_minutes: number;
  min_attendance_minutes: number | null;
  break_minutes: number;
  breaks: ScheduleBreak[];
  created_at: string | null;
  updated_at: string | null;
}

export interface ScheduleExceptionRecord {
  id: string;
  kind: ExceptionKind;
  membership: MemberRecord | null;
  starts_on: string;
  ends_on: string;
  reason: string | null;
  created_at: string | null;
}

export interface ScheduledSessionRecord {
  id: string;
  schedule_id: string;
  membership: MemberRecord | null;
  room: WorkspaceRoom | null;
  local_date: string;
  starts_at: string;
  ends_at: string;
  timezone: string | null;
  policy: Record<string, unknown> | null;
  state: ScheduledSessionState;
  exception_id: string | null;
  recordings: DashboardRecording[];
}

export interface PaginationMeta {
  currentPage: number;
  lastPage: number;
  perPage: number | null;
  total: number;
  from: number | null;
  to: number | null;
}

export interface PaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface PaginatedListResult<T> {
  items: T[];
  meta: PaginationMeta;
  links: PaginationLinks;
}

export interface SchedulesListQuery {
  membershipId?: string | null;
  teamId?: string | null;
  search?: string | null;
  page?: number;
}

export type SchedulesListResult = PaginatedListResult<ScheduleRecord>;

export interface CreateSchedulePayload {
  kind: ScheduleKind;
  membership_id?: string | null;
  team_id?: string | null;
  name: string;
  days?: number[];
  starts_on: string;
  ends_on?: string | null;
  start_time: string;
  end_time: string;
  timezone?: string | null;
  grace_minutes?: number;
  min_attendance_minutes?: number | null;
  break_minutes?: number;
  room_id?: string | null;
}

export interface UpdateSchedulePayload {
  scheduleId: string;
  name?: string;
  days?: number[];
  starts_on?: string;
  ends_on?: string | null;
  start_time?: string;
  end_time?: string;
  timezone?: string | null;
  grace_minutes?: number;
  min_attendance_minutes?: number | null;
  break_minutes?: number;
  room_id?: string | null;
  reason?: string | null;
}

export interface ScheduleExceptionsListQuery {
  from?: string | null;
  to?: string | null;
  membershipId?: string | null;
  page?: number;
}

export type ScheduleExceptionsListResult =
  PaginatedListResult<ScheduleExceptionRecord>;

export interface CreateScheduleExceptionPayload {
  kind: ExceptionKind;
  membership_id?: string | null;
  starts_on: string;
  ends_on: string;
  reason?: string | null;
}

export interface ScheduledSessionsListQuery {
  from: string;
  to: string;
  membershipId?: string | null;
  teamId?: string | null;
  state?: ScheduledSessionState | null;
  page?: number;
}

export type ScheduledSessionsListResult =
  PaginatedListResult<ScheduledSessionRecord>;

interface RawPaginatedResponse {
  data?: unknown;
  links?: unknown;
  meta?: unknown;
}

interface RawDataResponse {
  data?: unknown;
}

export function isScheduleKind(value: unknown): value is ScheduleKind {
  return (
    typeof value === "string" &&
    (SCHEDULE_KINDS as readonly string[]).includes(value)
  );
}

export function isExceptionKind(value: unknown): value is ExceptionKind {
  return (
    typeof value === "string" &&
    (EXCEPTION_KINDS as readonly string[]).includes(value)
  );
}

export function isScheduledSessionState(
  value: unknown,
): value is ScheduledSessionState {
  return (
    typeof value === "string" &&
    (SCHEDULED_SESSION_STATES as readonly string[]).includes(value)
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toNullableString(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function toFiniteNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function toNullableNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function getOrganizationBasePath(organizationId: string): string {
  return `/orgs/${encodeURIComponent(organizationId)}`;
}

function getSchedulePath(organizationId: string, scheduleId: string): string {
  return `${getOrganizationBasePath(organizationId)}/schedules/${encodeURIComponent(
    scheduleId,
  )}`;
}

function getExceptionPath(
  organizationId: string,
  exceptionId: string,
): string {
  return `${getOrganizationBasePath(
    organizationId,
  )}/schedule-exceptions/${encodeURIComponent(exceptionId)}`;
}

function getScheduledSessionPath(
  organizationId: string,
  scheduledSessionId: string,
): string {
  return `${getOrganizationBasePath(
    organizationId,
  )}/scheduled-sessions/${encodeURIComponent(scheduledSessionId)}`;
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

function toPositiveInteger(value: number | undefined, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 1) {
    return fallback;
  }

  return Math.floor(value);
}

function normalizePositiveInteger(value: unknown, fallback: number): number {
  return typeof value === "number" &&
    Number.isFinite(value) &&
    value > 0
    ? Math.floor(value)
    : fallback;
}

function buildPaginatedResult<T>(params: {
  response: RawPaginatedResponse;
  requestedPage: number;
  normalizeItem: (raw: unknown) => T | null;
}): PaginatedListResult<T> {
  const { response, requestedPage, normalizeItem } = params;
  const rawItems = Array.isArray(response.data) ? response.data : [];
  const items: T[] = [];

  for (const rawItem of rawItems) {
    const normalized = normalizeItem(rawItem);

    if (normalized !== null) {
      items.push(normalized);
    }
  }

  const meta = isRecord(response.meta) ? response.meta : {};
  const links = isRecord(response.links) ? response.links : {};
  const currentPage = normalizePositiveInteger(
    meta.current_page,
    requestedPage,
  );
  const lastPage = Math.max(
    1,
    normalizePositiveInteger(meta.last_page, currentPage),
  );
  const total =
    typeof meta.total === "number" && Number.isFinite(meta.total)
      ? Math.max(0, meta.total)
      : items.length;

  return {
    items,
    meta: {
      currentPage,
      lastPage,
      perPage: toNullableNumber(meta.per_page),
      total,
      from: toNullableNumber(meta.from),
      to: toNullableNumber(meta.to),
    },
    links: {
      first: toNullableString(links.first),
      last: toNullableString(links.last),
      prev: toNullableString(links.prev),
      next: toNullableString(links.next),
    },
  };
}

function normalizeRect(raw: unknown): WorkspaceRect {
  const record = isRecord(raw) ? raw : {};

  return {
    x: toFiniteNumber(record.x),
    y: toFiniteNumber(record.y),
    w: toFiniteNumber(record.w),
    h: toFiniteNumber(record.h),
  };
}

function normalizeRoom(raw: unknown): WorkspaceRoom | null {
  if (!isRecord(raw) || typeof raw.id !== "string") {
    return null;
  }

  const privacy: RoomPrivacy = raw.privacy === "private" ? "private" : "public";

  return {
    id: raw.id,
    name: typeof raw.name === "string" ? raw.name : "",
    privacy,
    guests_allowed: Boolean(raw.guests_allowed),
    bounds: normalizeRect(raw.bounds),
    floor: toNullableString(raw.floor),
    microphone_allowed: Boolean(raw.microphone_allowed),
    camera_allowed: Boolean(raw.camera_allowed),
    screen_share_allowed: Boolean(raw.screen_share_allowed),
    recording_allowed: Boolean(raw.recording_allowed),
    members: Array.isArray(raw.members)
      ? raw.members
          .filter(isRecord)
          .filter(
            (member) =>
              typeof member.id === "string" && typeof member.name === "string",
          )
          .map((member) => ({
            id: member.id as string,
            name: member.name as string,
          }))
      : null,
    created_at: toNullableString(raw.created_at),
  };
}

function normalizeTeamRef(raw: unknown): AuthTeam | null {
  if (
    !isRecord(raw) ||
    typeof raw.id !== "string" ||
    typeof raw.name !== "string"
  ) {
    return null;
  }

  return { id: raw.id, name: raw.name };
}

function normalizeMember(raw: unknown): MemberRecord | null {
  if (!isRecord(raw) || typeof raw.id !== "string") {
    return null;
  }

  const userRecord = isRecord(raw.user) ? raw.user : null;
  const user =
    userRecord && typeof userRecord.id === "string"
      ? {
          id: userRecord.id,
          name: typeof userRecord.name === "string" ? userRecord.name : "",
          phone:
            typeof userRecord.phone === "string" ? userRecord.phone : "",
        }
      : null;

  const teams = Array.isArray(raw.teams)
    ? raw.teams
        .map(normalizeTeamRef)
        .filter((team): team is AuthTeam => team !== null)
    : null;

  const role: OrgRole = isOrgRole(raw.role) ? raw.role : "student";
  const status: MembershipStatus = isMembershipStatus(raw.status)
    ? raw.status
    : "active";

  return {
    id: raw.id,
    role,
    status,
    user,
    teams,
    mentors: typeof raw.mentors === "string" ? raw.mentors : null,
    last_seen_at: toNullableString(raw.last_seen_at),
    sessions_revoked_at: toNullableString(raw.sessions_revoked_at),
    created_at: toNullableString(raw.created_at),
  };
}

function normalizeTeam(raw: unknown): ScheduleTeam | null {
  if (!isRecord(raw) || typeof raw.id !== "string") {
    return null;
  }

  const members = Array.isArray(raw.members)
    ? raw.members
        .map(normalizeMember)
        .filter((member): member is MemberRecord => member !== null)
    : null;

  return {
    id: raw.id,
    name: typeof raw.name === "string" ? raw.name : "",
    members_count:
      typeof raw.members_count === "number" &&
      Number.isFinite(raw.members_count)
        ? raw.members_count
        : (members?.length ?? null),
    members,
    created_at: toNullableString(raw.created_at),
  };
}

function normalizeBreak(raw: unknown): ScheduleBreak | null {
  if (!isRecord(raw)) {
    return null;
  }

  const start = typeof raw.start === "string" ? raw.start : "";
  const end = typeof raw.end === "string" ? raw.end : "";

  if (start.length === 0 && end.length === 0) {
    return null;
  }

  return { start, end };
}

function normalizeScheduleRecord(
  raw: Record<string, unknown>,
  fallbackId = "",
): ScheduleRecord {
  const kind: ScheduleKind = raw.kind === "one_off" ? "one_off" : "weekly";
  const days = Array.isArray(raw.days)
    ? raw.days.filter(
        (day): day is number =>
          typeof day === "number" &&
          Number.isInteger(day) &&
          day >= 1 &&
          day <= 7,
      )
    : [];

  return {
    id: typeof raw.id === "string" ? raw.id : fallbackId,
    name: typeof raw.name === "string" ? raw.name : "",
    kind,
    membership: normalizeMember(raw.membership),
    team: normalizeTeam(raw.team),
    room: normalizeRoom(raw.room),
    days,
    starts_on: typeof raw.starts_on === "string" ? raw.starts_on : "",
    ends_on: toNullableString(raw.ends_on),
    start_time: typeof raw.start_time === "string" ? raw.start_time : "",
    end_time: typeof raw.end_time === "string" ? raw.end_time : "",
    timezone: toNullableString(raw.timezone),
    grace_minutes: toFiniteNumber(raw.grace_minutes),
    min_attendance_minutes: toNullableNumber(raw.min_attendance_minutes),
    break_minutes: toFiniteNumber(raw.break_minutes),
    breaks: Array.isArray(raw.breaks)
      ? raw.breaks
          .map(normalizeBreak)
          .filter((item): item is ScheduleBreak => item !== null)
      : [],
    created_at: toNullableString(raw.created_at),
    updated_at: toNullableString(raw.updated_at),
  };
}

function normalizeExceptionRecord(
  raw: Record<string, unknown>,
  fallbackId = "",
): ScheduleExceptionRecord {
  const kind: ExceptionKind = isExceptionKind(raw.kind) ? raw.kind : "holiday";

  return {
    id: typeof raw.id === "string" ? raw.id : fallbackId,
    kind,
    membership: normalizeMember(raw.membership),
    starts_on: typeof raw.starts_on === "string" ? raw.starts_on : "",
    ends_on: typeof raw.ends_on === "string" ? raw.ends_on : "",
    reason: toNullableString(raw.reason),
    created_at: toNullableString(raw.created_at),
  };
}

const RECORDING_STATUSES: readonly RecordingStatus[] = [
  "recording",
  "ready",
  "failed",
];

const UPLOAD_STATUSES: readonly UploadStatus[] = [
  "pending",
  "uploading",
  "uploaded",
  "retrying",
  "failed",
];

function normalizeRecording(raw: unknown): DashboardRecording | null {
  if (!isRecord(raw) || typeof raw.id !== "string") {
    return null;
  }

  const status: RecordingStatus =
    typeof raw.status === "string" &&
    (RECORDING_STATUSES as readonly string[]).includes(raw.status)
      ? (raw.status as RecordingStatus)
      : "ready";
  const uploadStatus: UploadStatus =
    typeof raw.upload_status === "string" &&
    (UPLOAD_STATUSES as readonly string[]).includes(raw.upload_status)
      ? (raw.upload_status as UploadStatus)
      : "pending";

  return {
    id: raw.id,
    workspace_id:
      typeof raw.workspace_id === "string" ? raw.workspace_id : "",
    room_id: typeof raw.room_id === "string" ? raw.room_id : "",
    room_name: typeof raw.room_name === "string" ? raw.room_name : "",
    started_by: isRecord(raw.started_by)
      ? {
          membership_id:
            typeof raw.started_by.membership_id === "string"
              ? raw.started_by.membership_id
              : "",
          name:
            typeof raw.started_by.name === "string"
              ? raw.started_by.name
              : "",
        }
      : null,
    status,
    started_at: typeof raw.started_at === "string" ? raw.started_at : "",
    ended_at: toNullableString(raw.ended_at),
    size_bytes: toNullableNumber(raw.size_bytes),
    duration_seconds: toNullableNumber(raw.duration_seconds),
    upload_status: uploadStatus,
    upload_attempts: toNullableNumber(raw.upload_attempts),
    upload_progress: toNullableNumber(raw.upload_progress),
    next_attempt_at: toNullableString(raw.next_attempt_at),
    last_error: toNullableString(raw.last_error),
    stop_reason: toNullableString(raw.stop_reason),
    drive_file_id: toNullableString(raw.drive_file_id),
    drive_url: toNullableString(raw.drive_url),
    uploaded_at: toNullableString(raw.uploaded_at),
    transcript_status: toNullableString(raw.transcript_status),
    transcript_error: toNullableString(raw.transcript_error),
    transcribed_at: toNullableString(raw.transcribed_at),
    transcript: toNullableString(raw.transcript),
  };
}

function normalizeScheduledSessionRecord(
  raw: Record<string, unknown>,
  fallbackId = "",
): ScheduledSessionRecord {
  const state: ScheduledSessionState = isScheduledSessionState(raw.state)
    ? raw.state
    : "scheduled";

  return {
    id: typeof raw.id === "string" ? raw.id : fallbackId,
    schedule_id: typeof raw.schedule_id === "string" ? raw.schedule_id : "",
    membership: normalizeMember(raw.membership),
    room: normalizeRoom(raw.room),
    local_date: typeof raw.local_date === "string" ? raw.local_date : "",
    starts_at: typeof raw.starts_at === "string" ? raw.starts_at : "",
    ends_at: typeof raw.ends_at === "string" ? raw.ends_at : "",
    timezone: toNullableString(raw.timezone),
    policy: isRecord(raw.policy) ? raw.policy : null,
    state,
    exception_id: toNullableString(raw.exception_id),
    recordings: Array.isArray(raw.recordings)
      ? raw.recordings
          .map(normalizeRecording)
          .filter((item): item is DashboardRecording => item !== null)
      : [],
  };
}

function buildScheduleBody(
  payload: Partial<CreateSchedulePayload>,
): Record<string, unknown> {
  const body: Record<string, unknown> = {};

  if (payload.kind !== undefined) {
    body.kind = payload.kind;
  }

  if (payload.membership_id !== undefined) {
    body.membership_id = payload.membership_id;
  }

  if (payload.team_id !== undefined) {
    body.team_id = payload.team_id;
  }

  if (payload.name !== undefined) {
    body.name = payload.name.trim();
  }

  if (payload.days !== undefined) {
    body.days = payload.days;
  }

  if (payload.starts_on !== undefined) {
    body.starts_on = payload.starts_on;
  }

  if (payload.ends_on !== undefined) {
    body.ends_on = payload.ends_on;
  }

  if (payload.start_time !== undefined) {
    body.start_time = payload.start_time;
  }

  if (payload.end_time !== undefined) {
    body.end_time = payload.end_time;
  }

  if (payload.timezone !== undefined) {
    body.timezone = payload.timezone;
  }

  if (payload.grace_minutes !== undefined) {
    body.grace_minutes = payload.grace_minutes;
  }

  if (payload.min_attendance_minutes !== undefined) {
    body.min_attendance_minutes = payload.min_attendance_minutes;
  }

  if (payload.break_minutes !== undefined) {
    body.break_minutes = payload.break_minutes;
  }

  if (payload.room_id !== undefined) {
    body.room_id = payload.room_id;
  }

  return body;
}

function buildUpdateScheduleBody(
  payload: UpdateSchedulePayload,
): Record<string, unknown> {
  const body = buildScheduleBody({
    name: payload.name,
    days: payload.days,
    starts_on: payload.starts_on,
    ends_on: payload.ends_on,
    start_time: payload.start_time,
    end_time: payload.end_time,
    timezone: payload.timezone,
    grace_minutes: payload.grace_minutes,
    min_attendance_minutes: payload.min_attendance_minutes,
    break_minutes: payload.break_minutes,
    room_id: payload.room_id,
  });

  if (payload.reason !== undefined) {
    const trimmedReason = payload.reason?.trim();
    body.reason =
      trimmedReason && trimmedReason.length > 0 ? trimmedReason : null;
  }

  return body;
}

function buildExceptionBody(
  payload: CreateScheduleExceptionPayload,
): Record<string, unknown> {
  const body: Record<string, unknown> = {
    kind: payload.kind,
    starts_on: payload.starts_on,
    ends_on: payload.ends_on,
  };

  if (payload.membership_id !== undefined) {
    body.membership_id = payload.membership_id;
  }

  if (payload.reason !== undefined) {
    const trimmedReason = payload.reason?.trim();
    body.reason =
      trimmedReason && trimmedReason.length > 0 ? trimmedReason : null;
  }

  return body;
}

export async function getSchedules(
  organizationId: string,
  query: SchedulesListQuery = {},
): Promise<SchedulesListResult> {
  const page = toPositiveInteger(query.page, 1);
  const search = query.search?.trim();
  const queryString = buildQueryString({
    membership_id: query.membershipId ?? undefined,
    team_id: query.teamId ?? undefined,
    search: search && search.length > 0 ? search : undefined,
    // Laravel paginators use the standard `page` query parameter. The
    // documented response exposes pagination metadata and links.
    page: page > 1 ? String(page) : undefined,
  });

  const response = await apiRequest<RawPaginatedResponse>(
    `${getOrganizationBasePath(organizationId)}/schedules${queryString}`,
  );

  return buildPaginatedResult({
    response,
    requestedPage: page,
    normalizeItem: (item) =>
      isRecord(item) ? normalizeScheduleRecord(item) : null,
  });
}

export async function getSchedule(
  organizationId: string,
  scheduleId: string,
): Promise<ScheduleRecord> {
  const response = await apiRequest<RawDataResponse>(
    getSchedulePath(organizationId, scheduleId),
  );

  return normalizeScheduleRecord(
    isRecord(response.data) ? response.data : {},
    scheduleId,
  );
}

export async function createSchedule(
  organizationId: string,
  payload: CreateSchedulePayload,
): Promise<ScheduleRecord> {
  const response = await apiRequest<RawDataResponse>(
    `${getOrganizationBasePath(organizationId)}/schedules`,
    {
      method: "POST",
      body: buildScheduleBody(payload),
    },
  );

  return normalizeScheduleRecord(
    isRecord(response.data) ? response.data : {},
  );
}

export async function updateSchedule(
  organizationId: string,
  payload: UpdateSchedulePayload,
): Promise<ScheduleRecord> {
  const response = await apiRequest<RawDataResponse>(
    getSchedulePath(organizationId, payload.scheduleId),
    {
      method: "PUT",
      body: buildUpdateScheduleBody(payload),
    },
  );

  return normalizeScheduleRecord(
    isRecord(response.data) ? response.data : {},
    payload.scheduleId,
  );
}

export async function deleteSchedule(
  organizationId: string,
  scheduleId: string,
): Promise<void> {
  await apiRequest<null>(getSchedulePath(organizationId, scheduleId), {
    method: "DELETE",
  });
}

export async function getScheduleExceptions(
  organizationId: string,
  query: ScheduleExceptionsListQuery = {},
): Promise<ScheduleExceptionsListResult> {
  const page = toPositiveInteger(query.page, 1);
  const queryString = buildQueryString({
    from: query.from ?? undefined,
    to: query.to ?? undefined,
    membership_id: query.membershipId ?? undefined,
    page: page > 1 ? String(page) : undefined,
  });

  const response = await apiRequest<RawPaginatedResponse>(
    `${getOrganizationBasePath(organizationId)}/schedule-exceptions${queryString}`,
  );

  return buildPaginatedResult({
    response,
    requestedPage: page,
    normalizeItem: (item) =>
      isRecord(item) ? normalizeExceptionRecord(item) : null,
  });
}

export async function createScheduleException(
  organizationId: string,
  payload: CreateScheduleExceptionPayload,
): Promise<ScheduleExceptionRecord> {
  const response = await apiRequest<RawDataResponse>(
    `${getOrganizationBasePath(organizationId)}/schedule-exceptions`,
    {
      method: "POST",
      body: buildExceptionBody(payload),
    },
  );

  return normalizeExceptionRecord(
    isRecord(response.data) ? response.data : {},
  );
}

export async function deleteScheduleException(
  organizationId: string,
  exceptionId: string,
): Promise<void> {
  await apiRequest<null>(getExceptionPath(organizationId, exceptionId), {
    method: "DELETE",
  });
}

export async function getScheduledSessions(
  organizationId: string,
  query: ScheduledSessionsListQuery,
): Promise<ScheduledSessionsListResult> {
  const page = toPositiveInteger(query.page, 1);
  const queryString = buildQueryString({
    from: query.from,
    to: query.to,
    membership_id: query.membershipId ?? undefined,
    team_id: query.teamId ?? undefined,
    state: query.state ?? undefined,
    page: page > 1 ? String(page) : undefined,
  });

  const response = await apiRequest<RawPaginatedResponse>(
    `${getOrganizationBasePath(organizationId)}/scheduled-sessions${queryString}`,
  );

  return buildPaginatedResult({
    response,
    requestedPage: page,
    normalizeItem: (item) =>
      isRecord(item) ? normalizeScheduledSessionRecord(item) : null,
  });
}

export async function getScheduledSession(
  organizationId: string,
  scheduledSessionId: string,
): Promise<ScheduledSessionRecord> {
  const response = await apiRequest<RawDataResponse>(
    getScheduledSessionPath(organizationId, scheduledSessionId),
  );

  return normalizeScheduledSessionRecord(
    isRecord(response.data) ? response.data : {},
    scheduledSessionId,
  );
}
