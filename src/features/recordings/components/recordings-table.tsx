"use client";

import { Video } from "lucide-react";

import { Button } from "@/components/ui/button";
import { RecordingUploadProgress } from "@/features/recordings/components/recording-upload-progress";
import { RecordingUploadStatusBadge } from "@/features/recordings/components/recording-upload-status-badge";
import { RecordingsOutlineButton } from "@/features/recordings/components/recordings-outline-button";
import {
  RECORDING_ERROR_TEXT_CLASSES,
  type RecordingRow,
} from "@/features/recordings/data/recordings-mock";
import { cn } from "@/lib/utils";

const HEADER_CELL_CLASSES =
  "body-xs-medium bg-[#F7F9FE] px-4 py-3 text-left font-medium text-muted-foreground first:rounded-l-lg last:rounded-r-lg";

const VALUE_CELL_CLASSES = "body-md-regular whitespace-nowrap text-foreground";

export type RecordingRowAction = "stop" | "retry" | "delete";

interface RecordingsTableProps {
  rows: readonly RecordingRow[];
  onOpenInDrive: (row: RecordingRow) => void;
  onRetryUpload: (row: RecordingRow) => void;
  onStopRecording?: (row: RecordingRow) => void;
  onDeleteRecording?: (row: RecordingRow) => void;
  onViewDetails?: (row: RecordingRow) => void;
  canManageRecordings?: boolean;
  activeMembershipId?: string | null;
  pendingRowId?: string | null;
  pendingAction?: RecordingRowAction | null;
}

export function RecordingsTable({
  rows,
  onOpenInDrive,
  onRetryUpload,
  onStopRecording,
  onDeleteRecording,
  onViewDetails,
  canManageRecordings,
  activeMembershipId = null,
  pendingRowId = null,
  pendingAction = null,
}: RecordingsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px] text-left">
        <caption className="sr-only">Recording upload history</caption>

        <thead>
          <tr>
            <th scope="col" className={HEADER_CELL_CLASSES}>
              Session
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Host
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Duration
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Size
            </th>

            <th scope="col" className={cn(HEADER_CELL_CLASSES, "w-[220px]")}>
              Upload
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 py-10 text-center">
                <p className="body-sm-medium text-foreground">
                  No recordings yet.
                </p>

                <p className="body-xs-regular mt-1 text-muted-foreground">
                  Recordings started from a meeting room will appear here.
                </p>
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const isRowPending = pendingRowId === row.id;
              const isStopPending =
                isRowPending && pendingAction === "stop";
              const isRetryPending =
                isRowPending && pendingAction === "retry";
              const isDeletePending =
                isRowPending && pendingAction === "delete";
              const canStop =
                row.recordingStatus === "recording" &&
                Boolean(onStopRecording) &&
                (canManageRecordings === true ||
                  (Boolean(activeMembershipId) &&
                    row.startedByMembershipId === activeMembershipId));
              const canRetry =
                row.status === "failed" && canManageRecordings !== false;
              const canDelete =
                Boolean(onDeleteRecording) &&
                canManageRecordings !== false &&
                row.recordingStatus !== "recording";

              return (
                <tr
                  key={row.id}
                  className="group border-b border-border last:border-b-0"
                >
                  <td className="px-4 py-4 align-middle">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF0FF] text-[#2563EB]"
                      >
                        <Video
                          className="size-5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>

                      <div className="min-w-0">
                        <p className="body-md-medium font-semibold text-foreground">
                          {row.sessionName}
                        </p>

                        <p className="body-sm-regular text-muted-foreground">
                          {row.dateLabel}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td
                    className={cn("px-4 py-4 align-middle", VALUE_CELL_CLASSES)}
                  >
                    {row.hostName}
                  </td>

                  <td
                    className={cn("px-4 py-4 align-middle", VALUE_CELL_CLASSES)}
                  >
                    {row.durationLabel}
                  </td>

                  <td
                    className={cn("px-4 py-4 align-middle", VALUE_CELL_CLASSES)}
                  >
                    {row.sizeLabel}
                  </td>

                  <td className="px-4 py-4 align-middle">
                    <div className="flex flex-col gap-2">
                      {row.statusNote ? (
                        <p className="body-xs-regular text-muted-foreground">
                          {row.statusNote}
                        </p>
                      ) : null}

                      <RecordingUploadStatusBadge status={row.status} />

                      {typeof row.progressPercent === "number" ? (
                        <div className="flex flex-col gap-1">
                          <RecordingUploadProgress
                            percent={row.progressPercent}
                            label={`Upload progress for ${row.sessionName}`}
                          />

                          {row.status === "uploading" ? (
                            <p className="body-xs-regular text-muted-foreground">
                              {row.progressPercent}%
                            </p>
                          ) : null}
                        </div>
                      ) : null}

                      {row.retryNote ? (
                        <p className="body-xs-regular text-muted-foreground">
                          {row.retryNote}
                        </p>
                      ) : null}

                      {row.errorMessage ? (
                        <p
                          className={cn(
                            "body-sm-regular max-w-[190px]",
                            RECORDING_ERROR_TEXT_CLASSES,
                          )}
                        >
                          {row.errorMessage}
                        </p>
                      ) : null}
                    </div>
                  </td>

                  <td className="px-4 py-4 text-right align-middle">
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      {onViewDetails ? (
                        <RecordingsOutlineButton
                          onClick={() => onViewDetails(row)}
                          disabled={isRowPending}
                          aria-label={`View details for ${row.sessionName}`}
                        >
                          Details
                        </RecordingsOutlineButton>
                      ) : null}

                      {canStop && onStopRecording ? (
                        <Button
                          type="button"
                          size="48"
                          variant="destructive"
                          onClick={() => onStopRecording(row)}
                          disabled={isRowPending}
                          aria-busy={isStopPending}
                          aria-label={`Stop recording for ${row.sessionName}`}
                          className="h-10! w-auto! rounded-lg bg-destructive px-4 text-sm! font-medium! text-white hover:bg-destructive/90 disabled:opacity-60"
                        >
                          {isStopPending ? "Stopping…" : "Stop recording"}
                        </Button>
                      ) : null}

                      {row.status === "uploaded" ? (
                        <RecordingsOutlineButton
                          onClick={() => onOpenInDrive(row)}
                          disabled={isRowPending}
                          aria-label={`Open ${row.sessionName} in Google Drive`}
                        >
                          Open in Drive
                        </RecordingsOutlineButton>
                      ) : row.status === "failed" && canRetry ? (
                        <Button
                          type="button"
                          size="48"
                          onClick={() => onRetryUpload(row)}
                          disabled={isRowPending}
                          aria-busy={isRetryPending}
                          aria-label={`Retry upload for ${row.sessionName}`}
                          className="h-10! w-auto! rounded-lg px-5 text-sm! font-medium!"
                        >
                          {isRetryPending ? "Retrying…" : "Retry upload"}
                        </Button>
                      ) : null}

                      {canDelete && onDeleteRecording ? (
                        <RecordingsOutlineButton
                          onClick={() => onDeleteRecording(row)}
                          disabled={isRowPending}
                          aria-label={`Delete ${row.sessionName}`}
                          className="text-[#C42B2B]!"
                        >
                          {isDeletePending ? "Deleting…" : "Delete"}
                        </RecordingsOutlineButton>
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
