import type { DataResponse } from "@/features/auth/types/auth";
import type {
  DashboardRecording,
  RecordingStatus,
  UploadStatus,
} from "@/features/dashboard/api/dashboard-api";
import { apiRequest } from "@/lib/api/client";

export type RecordingResource = DashboardRecording;
export type { RecordingStatus, UploadStatus };

/**
 * Shape documented by the Postman collection for `GET /orgs/{organization}/drive`.
 * `state` has no documented enum beyond the `"connected"` example, so it is kept
 * as a string and interpreted by the presentation adapter.
 */
export interface DriveConnectionResource {
  state: string;
  account_email: string;
  folder_name: string;
  folder_url: string;
  last_error: string;
  connected_at: string;
}

export interface ConnectDrivePayload {
  folderName?: string;
  returnPath?: string;
}

export interface StartRecordingPayload {
  consent: true;
}

export interface ListRecordingsQuery {
  workspaceId?: string | null;
  roomId?: string | null;
  status?: RecordingStatus | null;
  uploadStatus?: UploadStatus | null;
  from?: string | null;
  to?: string | null;
  search?: string | null;
}

export interface RecordingsListResult {
  items: RecordingResource[];
  total: number;
}

interface ApiPaginationMeta {
  total?: number;
}

interface PaginatedResponse<T> {
  data?: T[];
  meta?: ApiPaginationMeta | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function readNullableText(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function readNumberOrNull(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function readRecordingStatus(value: unknown): RecordingStatus {
  return value === "recording" || value === "ready" || value === "failed"
    ? value
    : "failed";
}

function readUploadStatus(value: unknown): UploadStatus {
  return value === "pending" ||
    value === "uploading" ||
    value === "uploaded" ||
    value === "retrying" ||
    value === "failed"
    ? value
    : "failed";
}

function normalizeDriveConnection(value: unknown): DriveConnectionResource {
  const raw = isRecord(value) ? value : {};

  return {
    state: readText(raw.state),
    account_email: readText(raw.account_email),
    folder_name: readText(raw.folder_name),
    folder_url: readText(raw.folder_url),
    last_error: readText(raw.last_error),
    connected_at: readText(raw.connected_at),
  };
}

function normalizeRecording(value: unknown): RecordingResource {
  const raw = isRecord(value) ? value : {};
  const startedBy = isRecord(raw.started_by) ? raw.started_by : null;

  return {
    id: readText(raw.id),
    workspace_id: readText(raw.workspace_id),
    room_id: readText(raw.room_id),
    room_name: readText(raw.room_name),
    started_by: startedBy
      ? {
          membership_id: readText(startedBy.membership_id),
          name: readText(startedBy.name),
        }
      : null,
    status: readRecordingStatus(raw.status),
    started_at: readText(raw.started_at),
    ended_at: readNullableText(raw.ended_at),
    size_bytes: readNumberOrNull(raw.size_bytes),
    duration_seconds: readNumberOrNull(raw.duration_seconds),
    upload_status: readUploadStatus(raw.upload_status),
    upload_attempts: readNumberOrNull(raw.upload_attempts),
    upload_progress: readNumberOrNull(raw.upload_progress),
    next_attempt_at: readNullableText(raw.next_attempt_at),
    last_error: readNullableText(raw.last_error),
    stop_reason: readNullableText(raw.stop_reason),
    drive_file_id: readNullableText(raw.drive_file_id),
    drive_url: readNullableText(raw.drive_url),
    uploaded_at: readNullableText(raw.uploaded_at),
    transcript_status: readNullableText(raw.transcript_status),
    transcript_error: readNullableText(raw.transcript_error),
    transcribed_at: readNullableText(raw.transcribed_at),
    transcript: readNullableText(raw.transcript),
  };
}

function getOrganizationBasePath(organizationId: string): string {
  return `/orgs/${encodeURIComponent(organizationId)}`;
}

function getRecordingPath(
  organizationId: string,
  recordingId: string,
): string {
  return `${getOrganizationBasePath(
    organizationId,
  )}/recordings/${encodeURIComponent(recordingId)}`;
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

export async function getDriveConnection(
  organizationId: string,
): Promise<DriveConnectionResource> {
  const response = await apiRequest<DataResponse<unknown>>(
    `${getOrganizationBasePath(organizationId)}/drive`,
  );

  return normalizeDriveConnection(response.data);
}

export async function startDriveConnection(
  organizationId: string,
  payload: ConnectDrivePayload = {},
): Promise<string> {
  const body: Record<string, string> = {};
  const folderName = payload.folderName?.trim();
  const returnPath = payload.returnPath?.trim();

  if (folderName) {
    body.folder_name = folderName;
  }

  if (returnPath) {
    body.return_path = returnPath;
  }

  const response = await apiRequest<DataResponse<{ authorization_url?: unknown }>>(
    `${getOrganizationBasePath(organizationId)}/drive/connect`,
    {
      method: "POST",
      body,
    },
  );

  const authorizationUrl = readText(response.data?.authorization_url).trim();

  if (!authorizationUrl) {
    throw new Error(
      "The server did not return a Google Drive authorization URL.",
    );
  }

  return authorizationUrl;
}

export async function disconnectDrive(
  organizationId: string,
): Promise<void> {
  await apiRequest<null>(`${getOrganizationBasePath(organizationId)}/drive`, {
    method: "DELETE",
  });
}

export async function listRecordings(
  organizationId: string,
  query: ListRecordingsQuery = {},
): Promise<RecordingsListResult> {
  const queryString = buildQueryString({
    workspace_id: query.workspaceId ?? undefined,
    room_id: query.roomId ?? undefined,
    status: query.status ?? undefined,
    upload_status: query.uploadStatus ?? undefined,
    from: query.from ?? undefined,
    to: query.to ?? undefined,
    search: query.search ?? undefined,
  });

  const response = await apiRequest<PaginatedResponse<unknown>>(
    `${getOrganizationBasePath(organizationId)}/recordings${queryString}`,
  );

  const items = Array.isArray(response.data)
    ? response.data.map(normalizeRecording)
    : [];
  const rawTotal = response.meta?.total;

  return {
    items,
    total:
      typeof rawTotal === "number" && Number.isFinite(rawTotal)
        ? rawTotal
        : items.length,
  };
}

export async function getRecording(
  organizationId: string,
  recordingId: string,
): Promise<RecordingResource> {
  const response = await apiRequest<DataResponse<unknown>>(
    getRecordingPath(organizationId, recordingId),
  );

  return normalizeRecording(response.data);
}

export async function startRecording(
  organizationId: string,
  workspaceId: string,
  roomId: string,
  payload: StartRecordingPayload,
): Promise<RecordingResource> {
  const response = await apiRequest<DataResponse<unknown>>(
    `${getOrganizationBasePath(
      organizationId,
    )}/workspaces/${encodeURIComponent(
      workspaceId,
    )}/rooms/${encodeURIComponent(roomId)}/recordings`,
    {
      method: "POST",
      body: { consent: payload.consent },
    },
  );

  return normalizeRecording(response.data);
}

export async function stopRecording(
  organizationId: string,
  recordingId: string,
): Promise<RecordingResource> {
  const response = await apiRequest<DataResponse<unknown>>(
    `${getRecordingPath(organizationId, recordingId)}/stop`,
    { method: "POST" },
  );

  return normalizeRecording(response.data);
}

export async function retryRecordingUpload(
  organizationId: string,
  recordingId: string,
): Promise<RecordingResource> {
  const response = await apiRequest<DataResponse<unknown>>(
    `${getRecordingPath(organizationId, recordingId)}/retry`,
    { method: "POST" },
  );

  return normalizeRecording(response.data);
}

export async function deleteRecording(
  organizationId: string,
  recordingId: string,
): Promise<void> {
  await apiRequest<null>(getRecordingPath(organizationId, recordingId), {
    method: "DELETE",
  });
}
