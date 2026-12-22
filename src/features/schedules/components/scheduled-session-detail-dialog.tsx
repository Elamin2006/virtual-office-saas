"use client";

import { useQueryClient } from "@tanstack/react-query";
import { CalendarDays, Clock, MapPin, User, Video } from "lucide-react";
import { useEffect } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { formatDuration } from "@/features/dashboard/lib/dashboard-formatters";
import {
  formatMemberDateTime,
  getMemberName,
} from "@/features/members/lib/member-display";
import type { DashboardRecording } from "@/features/dashboard/api/dashboard-api";
import { ScheduledSessionStateBadge } from "@/features/schedules/components/scheduled-session-state-badge";
import { useScheduledSession } from "@/features/schedules/hooks/use-schedules";
import {
  formatBytes,
  formatScheduledSessionDate,
  formatScheduledSessionTime,
  formatScheduleTimeZoneLabel,
  getScheduleTimeZone,
  getSessionDetailErrorMessage,
  getSessionPolicyEntries,
} from "@/features/schedules/lib/schedule-display";
import { getRoomName } from "@/features/workspaces/lib/workspace-display";
import { isApiError } from "@/lib/api/errors";

const RECORDING_STATUS_LABELS: Record<string, string> = {
  recording: "Recording",
  ready: "Ready",
  failed: "Failed",
};

const UPLOAD_STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  uploading: "Uploading",
  uploaded: "Uploaded",
  retrying: "Retrying",
  failed: "Failed",
};

function getSafeHttpUrl(value: string | null | undefined): string | null {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

interface ScheduledSessionDetailDialogProps {
  organizationId: string;
  sessionId: string;
  fallbackTimeZone: string | null;
  onClose: () => void;
}

export function ScheduledSessionDetailDialog({
  organizationId,
  sessionId,
  fallbackTimeZone,
  onClose,
}: ScheduledSessionDetailDialogProps) {
  const queryClient = useQueryClient();
  const detailQuery = useScheduledSession(organizationId, sessionId);

  const error = detailQuery.error;
  const isUnauthorized = isApiError(error) && error.status === 401;

  useEffect(() => {
    if (!isUnauthorized) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [isUnauthorized, queryClient]);

  const session = detailQuery.data ?? null;
  const resolvedTimeZone = session
    ? getScheduleTimeZone(session.timezone, fallbackTimeZone)
    : fallbackTimeZone;
  const policyEntries = session
    ? getSessionPolicyEntries(session.policy)
    : [];

  function renderRecording(recording: DashboardRecording) {
    const safeDriveUrl = getSafeHttpUrl(recording.drive_url);
    const startedAt = formatMemberDateTime(
      recording.started_at,
      resolvedTimeZone,
    );
    const endedAt = formatMemberDateTime(recording.ended_at, resolvedTimeZone);
    const duration = formatDuration(recording.duration_seconds);
    const size = formatBytes(recording.size_bytes);
    const recordingStatus =
      RECORDING_STATUS_LABELS[recording.status] ?? recording.status;
    const uploadStatus =
      UPLOAD_STATUS_LABELS[recording.upload_status] ??
      recording.upload_status;

    return (
      <li
        key={recording.id}
        className="rounded-xl border border-border bg-background/40 p-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="body-sm-medium flex items-center gap-1.5 font-semibold text-foreground">
            <Video aria-hidden="true" className="size-4 shrink-0" />
            {recording.room_name.trim().length > 0
              ? recording.room_name
              : "Recorded session"}
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="body-xs-medium inline-flex w-fit items-center rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-muted-foreground">
              {recordingStatus}
            </span>
            <span className="body-xs-medium inline-flex w-fit items-center rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-muted-foreground">
              Upload: {uploadStatus}
            </span>
          </div>
        </div>

        <dl className="mt-2.5 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
          <div>
            <dt className="body-xs-regular text-muted-foreground">Started</dt>
            <dd className="body-sm-regular text-foreground">
              {startedAt ?? "—"}
            </dd>
          </div>

          <div>
            <dt className="body-xs-regular text-muted-foreground">Ended</dt>
            <dd className="body-sm-regular text-foreground">
              {endedAt ?? "—"}
            </dd>
          </div>

          {duration ? (
            <div>
              <dt className="body-xs-regular text-muted-foreground">
                Duration
              </dt>
              <dd className="body-sm-regular text-foreground">{duration}</dd>
            </div>
          ) : null}

          {size ? (
            <div>
              <dt className="body-xs-regular text-muted-foreground">Size</dt>
              <dd className="body-sm-regular text-foreground">{size}</dd>
            </div>
          ) : null}
        </dl>

        {recording.last_error ? (
          <p className="body-xs-regular mt-2 break-words text-destructive">
            Last error: {recording.last_error}
          </p>
        ) : null}

        {safeDriveUrl ? (
          <a
            href={safeDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="body-xs-medium mt-2.5 inline-flex text-[var(--action-primary-default)] underline-offset-4 hover:underline"
          >
            Open in Google Drive
          </a>
        ) : null}
      </li>
    );
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent className="sm:max-w-2xl">
        <DialogTitle className="text-heading-24">Session details</DialogTitle>

        <DialogDescription className="mt-1.5">
          Scheduled session details, policy, and recording metadata from the
          scheduling API.
        </DialogDescription>

        {detailQuery.isPending ? (
          <div
            aria-label="Loading session details"
            aria-busy="true"
            className="mt-6 space-y-4"
          >
            <Skeleton className="h-6 w-48 max-w-full" />
            <div className="grid gap-3 sm:grid-cols-2">
              {Array.from({ length: 4 }, (_, index) => (
                <Skeleton key={index} className="h-16 rounded-xl" />
              ))}
            </div>
            <Skeleton className="h-20 rounded-xl" />
          </div>
        ) : detailQuery.isError ? (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4"
          >
            <p className="body-sm-medium font-semibold text-foreground">
              Unable to load session details
            </p>

            <p className="body-xs-regular mt-1 text-muted-foreground">
              {getSessionDetailErrorMessage(detailQuery.error)}
            </p>

            {!isUnauthorized ? (
              <button
                type="button"
                onClick={() => void detailQuery.refetch()}
                disabled={detailQuery.isFetching}
                className="body-xs-medium mt-3 inline-flex h-8 items-center justify-center rounded-lg border border-border bg-card px-3 text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-60"
              >
                {detailQuery.isFetching ? "Trying again…" : "Try again"}
              </button>
            ) : null}
          </div>
        ) : session ? (
          <div className="mt-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="body-md-medium font-semibold break-words text-foreground">
                  {session.membership
                    ? getMemberName(session.membership)
                    : "Unassigned session"}
                </h3>

                <p className="body-xs-regular mt-1 text-muted-foreground">
                  Schedule ID: {session.schedule_id || "—"}
                </p>
              </div>

              <ScheduledSessionStateBadge state={session.state} />
            </div>

            <dl className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                <dt className="body-xs-regular inline-flex items-center gap-1.5 text-muted-foreground">
                  <CalendarDays aria-hidden="true" className="size-3.5" />
                  Date
                </dt>
                <dd className="body-sm-medium mt-0.5 break-words text-foreground">
                  {formatScheduledSessionDate(session, fallbackTimeZone)}
                </dd>
              </div>

              <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                <dt className="body-xs-regular inline-flex items-center gap-1.5 text-muted-foreground">
                  <Clock aria-hidden="true" className="size-3.5" />
                  Time
                </dt>
                <dd className="body-sm-medium mt-0.5 break-words text-foreground">
                  {formatScheduledSessionTime(session, fallbackTimeZone)}
                  <span className="body-xs-regular block text-muted-foreground">
                    {formatScheduleTimeZoneLabel(
                      session.timezone,
                      fallbackTimeZone,
                    )}
                  </span>
                </dd>
              </div>

              <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                <dt className="body-xs-regular inline-flex items-center gap-1.5 text-muted-foreground">
                  <User aria-hidden="true" className="size-3.5" />
                  Member
                </dt>
                <dd className="body-sm-medium mt-0.5 break-words text-foreground">
                  {session.membership
                    ? getMemberName(session.membership)
                    : "Not assigned"}
                </dd>
              </div>

              <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                <dt className="body-xs-regular inline-flex items-center gap-1.5 text-muted-foreground">
                  <MapPin aria-hidden="true" className="size-3.5" />
                  Room
                </dt>
                <dd className="body-sm-medium mt-0.5 break-words text-foreground">
                  {session.room ? getRoomName(session.room) : "No room assigned"}
                </dd>
              </div>
            </dl>

            {session.exception_id ? (
              <p className="body-xs-regular rounded-lg border border-border bg-muted/30 px-3.5 py-2.5 text-muted-foreground">
                This session is affected by exception{" "}
                <span className="font-medium text-foreground">
                  {session.exception_id}
                </span>
                .
              </p>
            ) : null}

            {policyEntries.length > 0 ? (
              <section aria-label="Session policy">
                <h4 className="body-sm-medium font-semibold text-foreground">
                  Policy
                </h4>

                <dl className="mt-2 grid gap-2 sm:grid-cols-2">
                  {policyEntries.map((entry) => (
                    <div
                      key={entry.label}
                      className="rounded-xl border border-border bg-background/40 px-3 py-2"
                    >
                      <dt className="body-xs-regular text-muted-foreground">
                        {entry.label}
                      </dt>
                      <dd className="body-sm-medium mt-0.5 break-words text-foreground">
                        {entry.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            <section aria-label="Session recordings">
              <h4 className="body-sm-medium font-semibold text-foreground">
                Recordings
              </h4>

              {session.recordings.length === 0 ? (
                <p className="body-xs-regular mt-2 text-muted-foreground">
                  No recordings are associated with this session.
                </p>
              ) : (
                <ul className="mt-2 flex flex-col gap-2.5">
                  {session.recordings.map(renderRecording)}
                </ul>
              )}
            </section>

            <p className="body-xs-regular rounded-lg border border-border bg-muted/30 px-3.5 py-2.5 text-muted-foreground">
              Joining sessions, live media, and attendance outcomes are handled
              outside the scheduling API. This dialog only shows documented
              scheduling data.
            </p>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
