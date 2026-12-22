import type { DataResponse } from "@/features/auth/types/auth";
import { apiRequest } from "@/lib/api/client";

export type RoomPrivacy = "public" | "private";

export const ROOM_PRIVACY_VALUES: readonly RoomPrivacy[] = [
  "public",
  "private",
] as const;

export interface WorkspacePoint {
  x: number;
  y: number;
}

export interface WorkspaceRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface WorkspaceFurniture {
  kind: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  rotated?: boolean;
  solid?: boolean;
}

export interface WorkspaceMap {
  width: number;
  height: number;
  spawn: WorkspacePoint;
  obstacles: WorkspaceRect[];
  theme: string;
  furniture: WorkspaceFurniture[];
}

export interface WorkspaceRoomMember {
  id: string;
  name: string;
}

export interface WorkspaceRoom {
  id: string;
  name: string;
  privacy: RoomPrivacy;
  guests_allowed: boolean;
  bounds: WorkspaceRect;
  floor?: string | null;
  microphone_allowed: boolean;
  camera_allowed: boolean;
  screen_share_allowed: boolean;
  recording_allowed: boolean;
  members?: WorkspaceRoomMember[] | null;
  created_at?: string | null;
}

export interface WorkspaceRecord {
  id: string;
  name: string;
  map: WorkspaceMap;
  rooms?: WorkspaceRoom[] | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export type WorkspaceMapInput = WorkspaceMap;

export interface CreateWorkspacePayload {
  name: string;
  map: WorkspaceMapInput;
}

export interface UpdateWorkspacePayload {
  workspaceId: string;
  name?: string;
  map: WorkspaceMapInput;
}

export interface CreateRoomPayload {
  name: string;
  privacy: RoomPrivacy;
  bounds: WorkspaceRect;
  guests_allowed?: boolean;
  microphone_allowed?: boolean;
  camera_allowed?: boolean;
  screen_share_allowed?: boolean;
  recording_allowed?: boolean;
  member_ids?: string[];
}

export type UpdateRoomPayload = Partial<CreateRoomPayload>;

export interface WorkspacesPaginationMeta {
  currentPage: number;
  lastPage: number;
  perPage: number | null;
  total: number;
  from: number | null;
  to: number | null;
}

export interface WorkspacesListResult {
  items: WorkspaceRecord[];
  meta: WorkspacesPaginationMeta;
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
}

export interface WorkspacesListQuery {
  page?: number;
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
  links?: ApiPaginationLinks | null;
  meta?: ApiPaginationMeta | null;
}

function getOrganizationBasePath(organizationId: string): string {
  return `/orgs/${encodeURIComponent(organizationId)}`;
}

function getWorkspacePath(
  organizationId: string,
  workspaceId: string,
): string {
  return `${getOrganizationBasePath(
    organizationId,
  )}/workspaces/${encodeURIComponent(workspaceId)}`;
}

function getRoomPath(
  organizationId: string,
  workspaceId: string,
  roomId: string,
): string {
  return `${getWorkspacePath(
    organizationId,
    workspaceId,
  )}/rooms/${encodeURIComponent(roomId)}`;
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

function normalizePositiveInteger(value: unknown, fallback: number): number {
  return typeof value === "number" &&
    Number.isFinite(value) &&
    value > 0
    ? Math.floor(value)
    : fallback;
}

function toPositiveInteger(value: number | undefined, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 1) {
    return fallback;
  }

  return Math.floor(value);
}

function toFiniteNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function normalizeRect(raw: WorkspaceRect | null | undefined): WorkspaceRect {
  return {
    x: toFiniteNumber(raw?.x),
    y: toFiniteNumber(raw?.y),
    w: toFiniteNumber(raw?.w),
    h: toFiniteNumber(raw?.h),
  };
}

function normalizeFurniture(raw: WorkspaceFurniture): WorkspaceFurniture {
  const normalized: WorkspaceFurniture = {
    kind: typeof raw.kind === "string" ? raw.kind : "",
    x: toFiniteNumber(raw.x),
    y: toFiniteNumber(raw.y),
  };

  if (typeof raw.w === "number" && Number.isFinite(raw.w)) {
    normalized.w = raw.w;
  }

  if (typeof raw.h === "number" && Number.isFinite(raw.h)) {
    normalized.h = raw.h;
  }

  if (typeof raw.rotated === "boolean") {
    normalized.rotated = raw.rotated;
  }

  if (typeof raw.solid === "boolean") {
    normalized.solid = raw.solid;
  }

  return normalized;
}

function normalizeMap(raw: WorkspaceMap | null | undefined): WorkspaceMap {
  const rawSpawn = raw?.spawn;

  return {
    width: toFiniteNumber(raw?.width),
    height: toFiniteNumber(raw?.height),
    spawn: {
      x: toFiniteNumber(rawSpawn?.x),
      y: toFiniteNumber(rawSpawn?.y),
    },
    obstacles: Array.isArray(raw?.obstacles)
      ? raw.obstacles.map(normalizeRect)
      : [],
    theme: typeof raw?.theme === "string" ? raw.theme : "",
    furniture: Array.isArray(raw?.furniture)
      ? raw.furniture.map(normalizeFurniture)
      : [],
  };
}

function normalizeRoom(raw: WorkspaceRoom): WorkspaceRoom {
  const privacy: RoomPrivacy = raw.privacy === "private" ? "private" : "public";

  return {
    id: raw.id,
    name: typeof raw.name === "string" ? raw.name : "",
    privacy,
    guests_allowed: Boolean(raw.guests_allowed),
    bounds: normalizeRect(raw.bounds),
    floor: typeof raw.floor === "string" ? raw.floor : null,
    microphone_allowed: Boolean(raw.microphone_allowed),
    camera_allowed: Boolean(raw.camera_allowed),
    screen_share_allowed: Boolean(raw.screen_share_allowed),
    recording_allowed: Boolean(raw.recording_allowed),
    members: Array.isArray(raw.members)
      ? raw.members
          .filter(
            (member): member is WorkspaceRoomMember =>
              typeof member?.id === "string" &&
              typeof member?.name === "string",
          )
          .map((member) => ({ id: member.id, name: member.name }))
      : null,
    created_at: raw.created_at ?? null,
  };
}

function normalizeWorkspace(raw: WorkspaceRecord): WorkspaceRecord {
  return {
    id: raw.id,
    name: typeof raw.name === "string" ? raw.name : "",
    map: normalizeMap(raw.map),
    rooms: Array.isArray(raw.rooms) ? raw.rooms.map(normalizeRoom) : [],
    created_at: raw.created_at ?? null,
    updated_at: raw.updated_at ?? null,
  };
}

function normalizeMapInput(map: WorkspaceMapInput): WorkspaceMapInput {
  return {
    width: map.width,
    height: map.height,
    spawn: { x: map.spawn.x, y: map.spawn.y },
    obstacles: map.obstacles.map((obstacle) => ({
      x: obstacle.x,
      y: obstacle.y,
      w: obstacle.w,
      h: obstacle.h,
    })),
    theme: map.theme,
    furniture: map.furniture.map((item) => {
      const normalized: WorkspaceFurniture = {
        kind: item.kind,
        x: item.x,
        y: item.y,
      };

      if (typeof item.w === "number") {
        normalized.w = item.w;
      }

      if (typeof item.h === "number") {
        normalized.h = item.h;
      }

      if (typeof item.rotated === "boolean") {
        normalized.rotated = item.rotated;
      }

      if (typeof item.solid === "boolean") {
        normalized.solid = item.solid;
      }

      return normalized;
    }),
  };
}

function buildRoomBody(
  payload: UpdateRoomPayload,
): Record<string, unknown> {
  const body: Record<string, unknown> = {};

  if (payload.name !== undefined) {
    body.name = payload.name.trim();
  }

  if (payload.privacy !== undefined) {
    body.privacy = payload.privacy;
  }

  if (payload.bounds !== undefined) {
    body.bounds = {
      x: payload.bounds.x,
      y: payload.bounds.y,
      w: payload.bounds.w,
      h: payload.bounds.h,
    };
  }

  if (payload.guests_allowed !== undefined) {
    body.guests_allowed = payload.guests_allowed;
  }

  if (payload.microphone_allowed !== undefined) {
    body.microphone_allowed = payload.microphone_allowed;
  }

  if (payload.camera_allowed !== undefined) {
    body.camera_allowed = payload.camera_allowed;
  }

  if (payload.screen_share_allowed !== undefined) {
    body.screen_share_allowed = payload.screen_share_allowed;
  }

  if (payload.recording_allowed !== undefined) {
    body.recording_allowed = payload.recording_allowed;
  }

  if (payload.member_ids !== undefined) {
    body.member_ids = payload.member_ids;
  }

  return body;
}

export async function getWorkspaces(
  organizationId: string,
  query: WorkspacesListQuery = {},
): Promise<WorkspacesListResult> {
  const page = toPositiveInteger(query.page, 1);
  const queryString = buildQueryString({
    // Laravel paginators use the standard `page` query parameter. The
    // documented response exposes pagination metadata and links.
    page: page > 1 ? String(page) : undefined,
  });

  const response = await apiRequest<PaginatedResponse<WorkspaceRecord>>(
    `${getOrganizationBasePath(organizationId)}/workspaces${queryString}`,
  );

  const items = Array.isArray(response.data)
    ? response.data.map(normalizeWorkspace)
    : [];
  const meta = response.meta ?? {};
  const currentPage = normalizePositiveInteger(meta.current_page, page);
  const lastPage = Math.max(
    1,
    normalizePositiveInteger(meta.last_page, currentPage),
  );
  const total =
    typeof meta.total === "number" && Number.isFinite(meta.total)
      ? Math.max(0, meta.total)
      : items.length;
  const perPage =
    typeof meta.per_page === "number" && Number.isFinite(meta.per_page)
      ? Math.max(1, meta.per_page)
      : null;
  const from =
    typeof meta.from === "number" && Number.isFinite(meta.from)
      ? meta.from
      : null;
  const to =
    typeof meta.to === "number" && Number.isFinite(meta.to) ? meta.to : null;

  return {
    items,
    meta: {
      currentPage,
      lastPage,
      perPage,
      total,
      from,
      to,
    },
    links: {
      first: response.links?.first ?? null,
      last: response.links?.last ?? null,
      prev: response.links?.prev ?? null,
      next: response.links?.next ?? null,
    },
  };
}

export async function getWorkspace(
  organizationId: string,
  workspaceId: string,
): Promise<WorkspaceRecord> {
  const response = await apiRequest<DataResponse<WorkspaceRecord>>(
    getWorkspacePath(organizationId, workspaceId),
  );

  return normalizeWorkspace(response.data);
}

export async function createWorkspace(
  organizationId: string,
  payload: CreateWorkspacePayload,
): Promise<WorkspaceRecord> {
  const response = await apiRequest<DataResponse<WorkspaceRecord>>(
    `${getOrganizationBasePath(organizationId)}/workspaces`,
    {
      method: "POST",
      body: {
        name: payload.name.trim(),
        map: normalizeMapInput(payload.map),
      },
    },
  );

  return normalizeWorkspace(response.data);
}

export async function updateWorkspace(
  organizationId: string,
  payload: UpdateWorkspacePayload,
): Promise<WorkspaceRecord> {
  const body: Record<string, unknown> = {
    map: normalizeMapInput(payload.map),
  };
  const name = payload.name?.trim();

  if (name && name.length > 0) {
    body.name = name;
  }

  const response = await apiRequest<DataResponse<WorkspaceRecord>>(
    getWorkspacePath(organizationId, payload.workspaceId),
    {
      method: "PUT",
      body,
    },
  );

  return normalizeWorkspace(response.data);
}

export async function deleteWorkspace(
  organizationId: string,
  workspaceId: string,
): Promise<void> {
  await apiRequest<null>(getWorkspacePath(organizationId, workspaceId), {
    method: "DELETE",
  });
}

export async function createRoom(
  organizationId: string,
  workspaceId: string,
  payload: CreateRoomPayload,
): Promise<WorkspaceRoom> {
  const response = await apiRequest<DataResponse<WorkspaceRoom>>(
    `${getWorkspacePath(organizationId, workspaceId)}/rooms`,
    {
      method: "POST",
      body: buildRoomBody(payload),
    },
  );

  return normalizeRoom(response.data);
}

export async function updateRoom(
  organizationId: string,
  workspaceId: string,
  roomId: string,
  payload: UpdateRoomPayload,
): Promise<WorkspaceRoom> {
  const response = await apiRequest<DataResponse<WorkspaceRoom>>(
    getRoomPath(organizationId, workspaceId, roomId),
    {
      method: "PUT",
      body: buildRoomBody(payload),
    },
  );

  return normalizeRoom(response.data);
}

export async function deleteRoom(
  organizationId: string,
  workspaceId: string,
  roomId: string,
): Promise<void> {
  await apiRequest<null>(getRoomPath(organizationId, workspaceId, roomId), {
    method: "DELETE",
  });
}
