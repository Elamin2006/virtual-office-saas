/**
 * Demonstration data only.
 *
 * These values mirror the reference design and are not read from or written to
 * a backend. The live recordings page reads the recordings API instead; this
 * file supplies shared presentation types/status metadata and the demo fixture.
 */

import type { RecordingStatus } from "@/features/dashboard/api/dashboard-api";

export const RECORDING_UPLOAD_STATUSES = [
  "pending",
  "queued",
  "uploading",
  "uploaded",
  "retrying",
  "failed",
] as const;

export type RecordingUploadStatus =
  (typeof RECORDING_UPLOAD_STATUSES)[number];

export interface RecordingUploadStatusMeta {
  label: string;
  badgeClassName: string;
  dotClassName: string;
}

export const RECORDING_UPLOAD_STATUS_META: Record<
  RecordingUploadStatus,
  RecordingUploadStatusMeta
> = {
  pending: {
    label: "Pending",
    badgeClassName: "bg-[#EFF2F9] text-[#2346A8]",
    dotClassName: "bg-[#2346A8]",
  },
  queued: {
    label: "Queued",
    badgeClassName: "bg-[#EFF2F9] text-[#2346A8]",
    dotClassName: "bg-[#2346A8]",
  },
  uploading: {
    label: "Uploading",
    badgeClassName: "bg-[#EFF2F9] text-[#2346A8]",
    dotClassName: "bg-[#2346A8]",
  },
  uploaded: {
    label: "Uploaded",
    badgeClassName: "bg-[#E8F4EF] text-[#0F7B54]",
    dotClassName: "bg-[#0F7B54]",
  },
  retrying: {
    label: "Retrying",
    badgeClassName: "bg-[#F8EFE3] text-[#B45309]",
    dotClassName: "bg-[#B45309]",
  },
  failed: {
    label: "Failed",
    badgeClassName: "bg-[#F8EDED] text-[#C42B2B]",
    dotClassName: "bg-[#C42B2B]",
  },
};

export const RECORDING_ERROR_TEXT_CLASSES = "text-[#C42B2B]";

export type DriveConnectionStatus = "connected" | "disconnected";

export interface DriveConnectionState {
  status: DriveConnectionStatus;
  accountEmail: string;
  folderPath: string;
  folderUrl?: string | null;
  lastError?: string | null;
}

export const RECORDINGS_DEMO_DRIVE_CONNECTION: DriveConnectionState = {
  status: "connected",
  accountEmail: "ops@masar.academy",
  folderPath: "Cirvo Recordings / Masar Bootcamp / 2026 / 12",
};

export interface RecordingRow {
  id: string;
  sessionName: string;
  dateLabel: string;
  hostName: string;
  durationLabel: string;
  sizeLabel: string;
  status: RecordingUploadStatus;
  progressPercent?: number;
  retryNote?: string;
  errorMessage?: string;
  recordingStatus?: RecordingStatus;
  driveUrl?: string | null;
  startedByMembershipId?: string | null;
  statusNote?: string;
}

export const RECORDINGS_DEMO_ROWS: readonly RecordingRow[] = [
  {
    id: "frontend-stand-up",
    sessionName: "Frontend stand-up",
    dateLabel: "Dec 1",
    hostName: "Omar Haddad",
    durationLabel: "48 min",
    sizeLabel: "612 MB",
    status: "uploaded",
  },
  {
    id: "design-critique",
    sessionName: "Design critique",
    dateLabel: "Dec 1",
    hostName: "Layla Mansour",
    durationLabel: "1h 12m",
    sizeLabel: "1.1 GB",
    status: "uploading",
    progressPercent: 64,
  },
  {
    id: "backend-office-hours",
    sessionName: "Backend office hours",
    dateLabel: "Dec 1",
    hostName: "Hany Fathy",
    durationLabel: "55 min",
    sizeLabel: "720 MB",
    status: "retrying",
    progressPercent: 20,
    retryNote: "Attempt 2 of 5, next in 30s",
  },
  {
    id: "evening-track-qa",
    sessionName: "Evening track Q&A",
    dateLabel: "Dec 1",
    hostName: "Omar Haddad",
    durationLabel: "1h 30m",
    sizeLabel: "1.4 GB",
    status: "failed",
    errorMessage: "Drive storage is full. Free up space, then retry.",
  },
  {
    id: "ui-ux-studio",
    sessionName: "UI/UX studio",
    dateLabel: "Dec 1",
    hostName: "Layla Mansour",
    durationLabel: "2h 5m",
    sizeLabel: "2.0 GB",
    status: "uploaded",
  },
  {
    id: "mentors-meeting",
    sessionName: "Mentors meeting",
    dateLabel: "Dec 1",
    hostName: "Hany Fathy",
    durationLabel: "25 min",
    sizeLabel: "310 MB",
    status: "queued",
  },
];
