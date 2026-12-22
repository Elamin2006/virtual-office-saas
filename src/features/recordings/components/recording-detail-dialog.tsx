"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import { formatDuration, getSafeExternalUrl } from "@/features/dashboard/lib/dashboard-formatters";
import { formatMemberDateTime } from "@/features/members/lib/member-display";
import { RecordingUploadStatusBadge } from "@/features/recordings/components/recording-upload-status-badge";
import { useRecordingDetail } from "@/features/recordings/hooks/use-recordings";
import {
  getRecordingsErrorMessage,
  RECORDING_STATUS_LABELS,
} from "@/features/recordings/lib/recordings-display";
import { formatBytes } from "@/features/schedules/lib/schedule-display";
import { isApiError } from "@/lib/api/errors";

interface RecordingDetailDialogProps {
  organizationId: string;
  recordingId: string;
  timeZone: string | null;
  onClose: () => void;
}

export function RecordingDetailDialog({
  organizationId,
  recordingId,
  timeZone,
  onClose,
}: RecordingDetailDialogProps) {
  const queryClient = useQueryClient();
  const detailQuery = useRecordingDetail(organizationId, recordingId);
  const isUnauthorized =
    isApiError(detailQuery.error) && detailQuery.error.status === 401;

  useEffect(() => {
    if (isUnauthorized) {
      void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
    }
  }, [isUnauthorized, queryClient]);

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  const recording = detailQuery.data ?? null;
  const roomName = recording?.room_name.trim() || "Recorded session";
  const driveUrl = getSafeExternalUrl(recording?.drive_url);
  const startedAt = formatMemberDateTime(recording?.started_at, timeZone);
  const endedAt = formatMemberDateTime(recording?.ended_at, timeZone);
  const nextAttemptAt = formatMemberDateTime(
    recording?.next_attempt_at,
    timeZone,
  );
  const uploadedAt = formatMemberDateTime(recording?.uploaded_at, timeZone);
  const transcribedAt = formatMemberDateTime(
    recording?.transcribed_at,
    timeZone,
  );
  const duration = formatDuration(recording?.duration_seconds);
  const size = formatBytes(recording?.size_bytes);

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogTitle>Recording details</DialogTitle>

        <DialogDescription className="mt-1.5">
          Status, upload information, and Google Drive link from the API.
        </DialogDescription>

        {detailQuery.isPending ? (
          <div aria-busy="true" className="mt-5 space-y-3">
            <Skeleton className="h-5 w-48 max-w-full" />
            <div className="grid gap-3 sm:grid-cols-2">
              {Array.from({ length: 8 }, (_, index) => (
                <Skeleton key={index} className="h-12 rounded-lg" />
              ))}
            </div>
          </div>
        ) : detailQuery.isError ? (
          <DashboardErrorState
            compact
            className="mt-5"
            title={
              isUnauthorized
                ? "Session expired"
                : "Could not load this recording"
            }
            message={getRecordingsErrorMessage(
              detailQuery.error,
              "Try again in a moment.",
            )}
            onRetry={() => void detailQuery.refetch()}
            isRetrying={detailQuery.isFetching}
          />
        ) : recording ? (
          <div className="mt-5">
            <p className="body-md-medium font-semibold text-foreground">
              {roomName}
            </p>

            <dl className="mt-4 grid gap-x-4 gap-y-3 sm:grid-cols-2">
              <div>
                <dt className="body-xs-regular text-muted-foreground">
                  Recording status
                </dt>
                <dd className="body-sm-regular text-foreground">
                  {RECORDING_STATUS_LABELS[recording.status]}
                </dd>
              </div>

              <div>
                <dt className="body-xs-regular text-muted-foreground">
                  Upload status
                </dt>
                <dd className="mt-0.5">
                  <RecordingUploadStatusBadge status={recording.upload_status} />
                </dd>
              </div>

              <div>
                <dt className="body-xs-regular text-muted-foreground">
                  Host
                </dt>
                <dd className="body-sm-regular text-foreground">
                  {recording.started_by?.name?.trim() || "—"}
                </dd>
              </div>

              <div>
                <dt className="body-xs-regular text-muted-foreground">
                  Started
                </dt>
                <dd className="body-sm-regular text-foreground">
                  {startedAt ?? "—"}
                </dd>
              </div>

              <div>
                <dt className="body-xs-regular text-muted-foreground">
                  Ended
                </dt>
                <dd className="body-sm-regular text-foreground">
                  {endedAt ?? "—"}
                </dd>
              </div>

              <div>
                <dt className="body-xs-regular text-muted-foreground">
                  Duration
                </dt>
                <dd className="body-sm-regular text-foreground">
                  {duration ?? "—"}
                </dd>
              </div>

              <div>
                <dt className="body-xs-regular text-muted-foreground">Size</dt>
                <dd className="body-sm-regular text-foreground">
                  {size ?? "—"}
                </dd>
              </div>

              <div>
                <dt className="body-xs-regular text-muted-foreground">
                  Upload attempts
                </dt>
                <dd className="body-sm-regular text-foreground">
                  {typeof recording.upload_attempts === "number"
                    ? String(recording.upload_attempts)
                    : "—"}
                </dd>
              </div>

              {nextAttemptAt ? (
                <div>
                  <dt className="body-xs-regular text-muted-foreground">
                    Next upload attempt
                  </dt>
                  <dd className="body-sm-regular text-foreground">
                    {nextAttemptAt}
                  </dd>
                </div>
              ) : null}

              {uploadedAt ? (
                <div>
                  <dt className="body-xs-regular text-muted-foreground">
                    Uploaded
                  </dt>
                  <dd className="body-sm-regular text-foreground">
                    {uploadedAt}
                  </dd>
                </div>
              ) : null}

              {recording.stop_reason ? (
                <div>
                  <dt className="body-xs-regular text-muted-foreground">
                    Stop reason
                  </dt>
                  <dd className="body-sm-regular break-words text-foreground">
                    {recording.stop_reason}
                  </dd>
                </div>
              ) : null}

              {recording.transcript_status ? (
                <div>
                  <dt className="body-xs-regular text-muted-foreground">
                    Transcript status
                  </dt>
                  <dd className="body-sm-regular text-foreground">
                    {recording.transcript_status}
                    {transcribedAt ? ` · ${transcribedAt}` : ""}
                  </dd>
                </div>
              ) : null}
            </dl>

            {recording.last_error ? (
              <p
                role="alert"
                className="body-sm-regular mt-4 break-words rounded-lg bg-destructive/10 px-3.5 py-3 text-destructive"
              >
                Last error: {recording.last_error}
              </p>
            ) : null}

            {recording.transcript_error ? (
              <p className="body-xs-regular mt-3 break-words text-destructive">
                Transcript error: {recording.transcript_error}
              </p>
            ) : null}

            {driveUrl ? (
              <p className="mt-4">
                <a
                  href={driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-sm-medium text-[var(--action-primary-default)] hover:underline"
                >
                  Open in Google Drive
                </a>
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-6 flex justify-end">
          <Button
            type="button"
            variant="outline"
            size="48"
            onClick={onClose}
            className="h-10! w-auto! rounded-lg border-border px-5 text-base! font-medium! text-foreground!"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
