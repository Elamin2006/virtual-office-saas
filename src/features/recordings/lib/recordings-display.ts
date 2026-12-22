import type {
  DriveConnectionResource,
  RecordingResource,
  RecordingStatus,
  UploadStatus,
} from "@/features/recordings/api/recordings-api";
import type {
  DriveConnectionState,
  RecordingRow,
  RecordingUploadStatus,
} from "@/features/recordings/data/recordings-mock";
import {
  formatDuration,
  formatShortDate,
  getSafeExternalUrl,
  parseDateValue,
} from "@/features/dashboard/lib/dashboard-formatters";
import { formatMemberDateTime } from "@/features/members/lib/member-display";
import { formatBytes } from "@/features/schedules/lib/schedule-display";
import { isApiError } from "@/lib/api/errors";

export const RECORDING_STATUS_LABELS: Record<RecordingStatus, string> = {
  recording: "Recording",
  ready: "Ready",
  failed: "Failed",
};

export const UPLOAD_STATUS_LABELS: Record<UploadStatus, string> = {
  pending: "Pending",
  uploading: "Uploading",
  uploaded: "Uploaded",
  retrying: "Retrying",
  failed: "Failed",
};

/**
 * Maps the documented Drive connection resource to the existing card state.
 * The API only documents `"connected"` as an example state value; any other
 * value is treated as disconnected until the backend enum is documented.
 */
export function mapDriveConnection(
  resource: DriveConnectionResource,
): DriveConnectionState {
  const normalizedState = resource.state.trim().toLowerCase();
  const isConnected = normalizedState === "connected";
  const accountEmail = resource.account_email.trim();
  const folderName = resource.folder_name.trim();
  const lastError = resource.last_error.trim();

  return {
    status: isConnected ? "connected" : "disconnected",
    accountEmail: accountEmail.length > 0 ? accountEmail : "—",
    folderPath: folderName.length > 0 ? folderName : "—",
    folderUrl: getSafeExternalUrl(resource.folder_url),
    lastError: lastError.length > 0 ? lastError : null,
  };
}

function formatRetryNote(
  recording: RecordingResource,
  timeZone?: string | null,
): string | undefined {
  if (recording.upload_status !== "retrying") {
    return undefined;
  }

  const attempts =
    typeof recording.upload_attempts === "number" &&
    Number.isFinite(recording.upload_attempts) &&
    recording.upload_attempts > 0
      ? Math.floor(recording.upload_attempts)
      : null;
  const nextAttempt = formatMemberDateTime(
    recording.next_attempt_at,
    timeZone,
  );

  if (attempts !== null && nextAttempt) {
    return `Attempt ${attempts}, next ${nextAttempt}`;
  }

  if (attempts !== null) {
    return `Attempt ${attempts}`;
  }

  if (nextAttempt) {
    return `Next attempt ${nextAttempt}`;
  }

  return undefined;
}

function normalizeProgressPercent(
  value: number | null | undefined,
): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return undefined;
  }

  // The Postman schema does not state whether `upload_progress` is a 0–100
  // percentage or a 0–1 fraction. Treat it as a percentage and clamp it.
  return Math.min(100, Math.max(0, Math.round(value)));
}

function getRecordingStatusNote(
  recording: RecordingResource,
): string | undefined {
  if (recording.status === "recording") {
    return "Recording in progress";
  }

  if (recording.status === "failed") {
    return "The recording service produced no file.";
  }

  return undefined;
}

export function mapRecordingToRow(
  recording: RecordingResource,
  timeZone?: string | null,
): RecordingRow {
  const startedAt = parseDateValue(recording.started_at);
  const roomName = recording.room_name.trim();
  const duration = formatDuration(recording.duration_seconds);
  const size = formatBytes(recording.size_bytes);
  const uploadStatus = recording.upload_status as RecordingUploadStatus;
  const showProgress =
    uploadStatus === "uploading" || uploadStatus === "retrying";
  const lastError = recording.last_error?.trim();

  return {
    id: recording.id,
    sessionName: roomName.length > 0 ? roomName : "Recorded session",
    dateLabel: startedAt ? formatShortDate(startedAt, timeZone) : "—",
    hostName: recording.started_by?.name?.trim() || "—",
    durationLabel:
      duration ?? (recording.status === "recording" ? "In progress" : "—"),
    sizeLabel: size ?? "—",
    status: uploadStatus,
    progressPercent: showProgress
      ? normalizeProgressPercent(recording.upload_progress)
      : undefined,
    retryNote: formatRetryNote(recording, timeZone),
    errorMessage: lastError && lastError.length > 0 ? lastError : undefined,
    recordingStatus: recording.status,
    driveUrl: getSafeExternalUrl(recording.drive_url),
    startedByMembershipId: recording.started_by?.membership_id ?? null,
    statusNote: getRecordingStatusNote(recording),
  };
}

export function mapRecordingListToRows(
  recordings: readonly RecordingResource[],
  timeZone?: string | null,
): RecordingRow[] {
  return recordings.map((recording) => mapRecordingToRow(recording, timeZone));
}

export function getRecordingsErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to manage recordings.";
    }

    if (error.status === 403) {
      return "You do not have permission to perform this recordings action.";
    }

    if (error.status === 404) {
      return "This organization, workspace, room, or recording could not be found.";
    }

    if (error.status === 409) {
      return error.message.trim().length > 0
        ? error.message
        : "This action conflicts with the current recording or Google Drive state.";
    }

    if (error.status === 422) {
      return error.message.trim().length > 0
        ? error.message
        : "The recordings request could not be completed.";
    }

    if (error.status === 429) {
      return "Too many requests. Wait a moment and try again.";
    }

    if (error.status === 503) {
      return error.message.trim().length > 0
        ? error.message
        : "The recording service or Google Drive is temporarily unavailable. Try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return fallback;
}
