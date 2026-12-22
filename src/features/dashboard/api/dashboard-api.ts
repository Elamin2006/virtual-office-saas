import type {
  DataResponse,
  MembershipStatus,
  OrgRole,
} from "@/features/auth/types/auth";
import {
  getConversations as getMessagesConversations,
  type Conversation,
} from "@/features/messages/api/messages-api";
import { apiRequest } from "@/lib/api/client";

export interface DashboardTeamRef {
  id: string;
  name: string;
}

export interface DashboardMemberRef {
  id: string;
  name: string;
}

export interface DashboardMentee extends DashboardMemberRef {
  teams?: DashboardTeamRef[] | null;
}

export interface DashboardMentorship {
  teams?: DashboardTeamRef[] | null;
  mentors?: DashboardMemberRef[] | null;
  students?: DashboardMentee[] | null;
}

export interface DashboardPresenceRoom {
  id: string;
  name: string;
}

export interface DashboardPresencePlace {
  workspace_id: string;
  room: DashboardPresenceRoom | null;
  status: string | null;
  in_conversation: boolean | null;
}

export interface DashboardPresenceEntry {
  membership: {
    id: string;
    name: string;
    role: OrgRole;
  };
  since: string | null;
  presence: string;
  place: DashboardPresencePlace | null;
}

export interface DashboardNotification {
  id: string;
  type: string;
  subject_id: string | null;
  data: Record<string, unknown> | null;
  read_at: string | null;
  created_at: string;
}

export interface DashboardNotificationsResponse
  extends DataResponse<DashboardNotification[]> {
  meta?: {
    unread?: number | null;
  };
}

export interface DashboardNotificationsResult {
  items: DashboardNotification[];
  unread: number;
}

export type ScheduledSessionState = "scheduled" | "excused" | "cancelled";

export interface DashboardScheduledSession {
  id: string;
  schedule_id: string;
  membership: {
    id: string;
    role: OrgRole;
    status?: MembershipStatus;
    user?: {
      id: string;
      name: string;
      phone?: string;
    } | null;
    teams?: DashboardTeamRef[] | null;
  };
  room: {
    id: string;
    name: string;
  } | null;
  local_date: string;
  starts_at: string;
  ends_at: string;
  timezone: string | null;
  policy?: Record<string, unknown> | null;
  state: ScheduledSessionState;
  exception_id?: string | null;
  recordings?: DashboardRecording[] | null;
}

export type RecordingStatus = "recording" | "ready" | "failed";

export type UploadStatus =
  | "pending"
  | "uploading"
  | "uploaded"
  | "retrying"
  | "failed";

export interface DashboardRecording {
  id: string;
  workspace_id: string;
  room_id: string;
  room_name: string;
  started_by?: {
    membership_id: string;
    name: string;
  } | null;
  status: RecordingStatus;
  started_at: string;
  ended_at?: string | null;
  size_bytes?: number | null;
  duration_seconds?: number | null;
  upload_status: UploadStatus;
  upload_attempts?: number | null;
  upload_progress?: number | null;
  next_attempt_at?: string | null;
  last_error?: string | null;
  stop_reason?: string | null;
  drive_file_id?: string | null;
  drive_url?: string | null;
  uploaded_at?: string | null;
  transcript_status?: string | null;
  transcript_error?: string | null;
  transcribed_at?: string | null;
  transcript?: string | null;
}

export type DashboardConversation = Conversation;

export interface DashboardTeam {
  id: string;
  name: string;
  members_count?: number | null;
  created_at?: string | null;
}

interface ApiPaginationMeta {
  current_page?: number;
  from?: number | null;
  last_page?: number;
  per_page?: number;
  to?: number | null;
  total?: number;
}

interface ApiPaginationLinks {
  first?: string | null;
  last?: string | null;
  prev?: string | null;
  next?: string | null;
}

interface PaginatedResponse<T> {
  data: T[];
  links?: ApiPaginationLinks;
  meta?: ApiPaginationMeta;
}

export interface DashboardListResult<T> {
  items: T[];
  total: number;
}

export interface ScheduledSessionsQuery {
  from: string;
  to: string;
  teamId?: string | null;
  membershipId?: string | null;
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

function toPaginationTotal(
  meta: ApiPaginationMeta | undefined,
  itemCount: number,
): number {
  return typeof meta?.total === "number" && Number.isFinite(meta.total)
    ? meta.total
    : itemCount;
}

export async function getOrganizationPresence(
  organizationId: string,
): Promise<DashboardPresenceEntry[]> {
  const response = await apiRequest<DataResponse<DashboardPresenceEntry[]>>(
    `${getOrganizationBasePath(organizationId)}/presence`,
  );

  return Array.isArray(response.data) ? response.data : [];
}

export async function getOrganizationNotifications(
  organizationId: string,
): Promise<DashboardNotificationsResult> {
  const response = await apiRequest<DashboardNotificationsResponse>(
    `${getOrganizationBasePath(organizationId)}/notifications`,
  );

  const rawUnread = response.meta?.unread;
  const unread =
    typeof rawUnread === "number" && Number.isFinite(rawUnread)
      ? Math.max(0, rawUnread)
      : 0;

  return {
    items: Array.isArray(response.data) ? response.data : [],
    unread,
  };
}

export async function markNotificationsRead(
  organizationId: string,
  ids?: ReadonlyArray<string | number>,
): Promise<number> {
  const response = await apiRequest<DataResponse<{ unread?: number | null }>>(
    `${getOrganizationBasePath(organizationId)}/notifications/read`,
    {
      method: "POST",
      body: ids && ids.length > 0 ? { ids: [...ids] } : {},
    },
  );

  const unread = response.data?.unread;

  return typeof unread === "number" && Number.isFinite(unread)
    ? Math.max(0, unread)
    : 0;
}

export async function getScheduledSessions(
  organizationId: string,
  query: ScheduledSessionsQuery,
): Promise<DashboardListResult<DashboardScheduledSession>> {
  const queryString = buildQueryString({
    from: query.from,
    to: query.to,
    team_id: query.teamId ?? undefined,
    membership_id: query.membershipId ?? undefined,
  });

  const response = await apiRequest<
    PaginatedResponse<DashboardScheduledSession>
  >(
    `${getOrganizationBasePath(organizationId)}/scheduled-sessions${queryString}`,
  );

  const items = Array.isArray(response.data) ? response.data : [];

  return {
    items,
    total: toPaginationTotal(response.meta, items.length),
  };
}

export async function getMentorship(
  organizationId: string,
): Promise<DashboardMentorship> {
  const response = await apiRequest<DataResponse<DashboardMentorship>>(
    `${getOrganizationBasePath(organizationId)}/mentorship`,
  );

  return response.data ?? {};
}

export async function getRecordings(
  organizationId: string,
): Promise<DashboardListResult<DashboardRecording>> {
  const response = await apiRequest<PaginatedResponse<DashboardRecording>>(
    `${getOrganizationBasePath(organizationId)}/recordings`,
  );

  const items = Array.isArray(response.data) ? response.data : [];

  return {
    items,
    total: toPaginationTotal(response.meta, items.length),
  };
}

export async function getConversations(
  organizationId: string,
): Promise<DashboardConversation[]> {
  return getMessagesConversations(organizationId);
}

export async function getTeams(
  organizationId: string,
): Promise<DashboardListResult<DashboardTeam>> {
  const response = await apiRequest<PaginatedResponse<DashboardTeam>>(
    `${getOrganizationBasePath(organizationId)}/teams`,
  );

  const items = Array.isArray(response.data) ? response.data : [];

  return {
    items,
    total: toPaginationTotal(response.meta, items.length),
  };
}
