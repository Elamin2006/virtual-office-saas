import { apiRequest } from "@/lib/api/client";

export interface MeetingWorldToken {
  token: string;
  url: string;
  expires_at: string;
}

export interface MeetingMediaToken extends MeetingWorldToken {
  room: string;
  sources: string[];
  host: boolean;
}

export interface MeetingHostState {
  mute_all: boolean;
  screen_share: boolean;
}

export interface MuteMeetingPayload {
  muted: boolean;
  identity?: string | null;
}

export interface ScreenShareMeetingPayload {
  allowed: boolean;
  identity?: string | null;
}

export interface LowerHandsPayload {
  identity?: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function readBoolean(value: unknown): boolean {
  return typeof value === "boolean" ? value : false;
}

function getOrganizationBasePath(organizationId: string): string {
  return `/orgs/${encodeURIComponent(organizationId)}`;
}

function getWorkspaceBasePath(
  organizationId: string,
  workspaceId: string,
): string {
  return `${getOrganizationBasePath(
    organizationId,
  )}/workspaces/${encodeURIComponent(workspaceId)}`;
}

function getRoomBasePath(
  organizationId: string,
  workspaceId: string,
  roomId: string,
): string {
  return `${getWorkspaceBasePath(
    organizationId,
    workspaceId,
  )}/rooms/${encodeURIComponent(roomId)}`;
}

function normalizeWorldToken(value: unknown): MeetingWorldToken {
  const raw = isRecord(value) ? value : {};

  return {
    token: readText(raw.token),
    url: readText(raw.url),
    expires_at: readText(raw.expires_at),
  };
}

function normalizeMediaToken(value: unknown): MeetingMediaToken {
  const raw = isRecord(value) ? value : {};
  const sources = Array.isArray(raw.sources)
    ? raw.sources.filter(
        (source): source is string => typeof source === "string",
      )
    : [];

  return {
    token: readText(raw.token),
    url: readText(raw.url),
    expires_at: readText(raw.expires_at),
    room: readText(raw.room),
    sources,
    host: readBoolean(raw.host),
  };
}

function normalizeHostState(value: unknown): MeetingHostState {
  const raw = isRecord(value) ? value : {};

  return {
    mute_all: readBoolean(raw.mute_all),
    screen_share: readBoolean(raw.screen_share),
  };
}

export async function getWorldToken(
  organizationId: string,
  workspaceId: string,
): Promise<MeetingWorldToken> {
  const response = await apiRequest<{ data?: unknown }>(
    `${getWorkspaceBasePath(organizationId, workspaceId)}/world-token`,
    { method: "POST" },
  );

  return normalizeWorldToken(response.data);
}

export async function getMediaToken(
  organizationId: string,
  workspaceId: string,
  roomId: string | null,
): Promise<MeetingMediaToken> {
  const response = await apiRequest<{ data?: unknown }>(
    `${getWorkspaceBasePath(organizationId, workspaceId)}/media-token`,
    {
      method: "POST",
      body: { room_id: roomId },
    },
  );

  return normalizeMediaToken(response.data);
}

export async function setMeetingHand(
  organizationId: string,
  workspaceId: string,
  roomId: string,
  raised: boolean,
): Promise<void> {
  await apiRequest<null>(
    `${getRoomBasePath(organizationId, workspaceId, roomId)}/meeting/hand`,
    {
      method: "PUT",
      body: { raised },
    },
  );
}

export async function muteMeetingParticipants(
  organizationId: string,
  workspaceId: string,
  roomId: string,
  payload: MuteMeetingPayload,
): Promise<MeetingHostState> {
  const body: Record<string, unknown> = { muted: payload.muted };

  if (typeof payload.identity === "string" && payload.identity.trim().length > 0) {
    body.identity = payload.identity.trim();
  }

  const response = await apiRequest<{ data?: unknown }>(
    `${getRoomBasePath(organizationId, workspaceId, roomId)}/meeting/mute`,
    {
      method: "POST",
      body,
    },
  );

  return normalizeHostState(response.data);
}

export async function setMeetingScreenShare(
  organizationId: string,
  workspaceId: string,
  roomId: string,
  payload: ScreenShareMeetingPayload,
): Promise<MeetingHostState> {
  const body: Record<string, unknown> = { allowed: payload.allowed };

  if (typeof payload.identity === "string" && payload.identity.trim().length > 0) {
    body.identity = payload.identity.trim();
  }

  const response = await apiRequest<{ data?: unknown }>(
    `${getRoomBasePath(organizationId, workspaceId, roomId)}/meeting/screen-share`,
    {
      method: "PUT",
      body,
    },
  );

  return normalizeHostState(response.data);
}

export async function lowerMeetingHands(
  organizationId: string,
  workspaceId: string,
  roomId: string,
  payload: LowerHandsPayload = {},
): Promise<void> {
  const body: Record<string, unknown> = {};

  if (typeof payload.identity === "string" && payload.identity.trim().length > 0) {
    body.identity = payload.identity.trim();
  }

  await apiRequest<null>(
    `${getRoomBasePath(organizationId, workspaceId, roomId)}/meeting/hands`,
    {
      method: "POST",
      body,
    },
  );
}
