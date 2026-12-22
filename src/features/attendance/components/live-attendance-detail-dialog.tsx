"use client";

import { useQueryClient } from "@tanstack/react-query";
import { CircleAlert, FileEdit, MessageSquarePlus, RefreshCw } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { LiveAttendanceStatusBadge } from "@/features/attendance/components/live-attendance-status-badge";
import { useAttendanceDetail } from "@/features/attendance/hooks/use-attendance";
import {
  formatAttendanceDurationSeconds,
  formatAttendanceLateSeconds,
  formatAttendanceScheduledWindow,
  formatAttendanceTimestamp,
  getAttendanceLoadErrorMessage,
  getAttendanceMemberName,
  getAttendanceTeamLabel,
  getAttendanceTimeZone,
} from "@/features/attendance/lib/attendance-display";
import type { AttendanceSessionRecord } from "@/features/attendance/types/attendance.types";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

interface LiveAttendanceDetailDialogProps {
  organizationId: string;
  attendanceSessionId: string;
  fallbackRecord?: AttendanceSessionRecord | null;
  fallbackTimeZone: string | null;
  canCorrect: boolean;
  canRequestReview: boolean;
  onClose: () => void;
  onCorrect: (record: AttendanceSessionRecord) => void;
  onRequestReview: (record: AttendanceSessionRecord) => void;
}

export function LiveAttendanceDetailDialog({
  organizationId,
  attendanceSessionId,
  fallbackRecord = null,
  fallbackTimeZone,
  canCorrect,
  canRequestReview,
  onClose,
  onCorrect,
  onRequestReview,
}: LiveAttendanceDetailDialogProps) {
  const queryClient = useQueryClient();
  const detailQuery = useAttendanceDetail(organizationId, attendanceSessionId);

  useEffect(() => {
    if (isApiError(detailQuery.error) && detailQuery.error.status === 401) {
      void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
    }
  }, [detailQuery.error, queryClient]);

  const record = detailQuery.data ?? fallbackRecord;
  const timeZone = record
    ? getAttendanceTimeZone(record, fallbackTimeZone)
    : fallbackTimeZone;

  return (
    <Dialog open onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogTitle>Attendance record details</DialogTitle>

        <DialogDescription className="mt-1">
          {record
            ? `${getAttendanceMemberName(record)} · ${getAttendanceTeamLabel(record)}${timeZone ? ` · ${timeZone}` : ""}`
            : "Detailed attendance record from the backend."}
        </DialogDescription>

        {detailQuery.isPending && !record ? (
          <div className="mt-5 space-y-4" aria-busy="true">
            <Skeleton className="h-16 w-full rounded-xl" />
            <div className="grid gap-3 sm:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <Skeleton key={index} className="h-16 rounded-xl" />
              ))}
            </div>
          </div>
        ) : detailQuery.isError && !record ? (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-destructive/30 bg-destructive/5 p-4"
          >
            <div className="flex items-start gap-2.5">
              <CircleAlert
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-destructive"
              />
              <div className="min-w-0 flex-1">
                <p className="body-sm-medium text-foreground">
                  Could not load attendance details
                </p>
                <p className="body-xs-regular mt-0.5 text-muted-foreground">
                  {getAttendanceLoadErrorMessage(detailQuery.error)}
                </p>
                <button
                  type="button"
                  onClick={() => void detailQuery.refetch()}
                  disabled={detailQuery.isFetching}
                  className="body-xs-medium mt-3 inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-foreground hover:bg-muted disabled:opacity-60"
                >
                  <RefreshCw
                    aria-hidden="true"
                    className={cn(
                      "size-3.5",
                      detailQuery.isFetching && "animate-spin",
                    )}
                  />
                  Try again
                </button>
              </div>
            </div>
          </div>
        ) : record ? (
          <div className="mt-5 space-y-5">
            {detailQuery.isError ? (
              <p
                role="alert"
                className="body-xs-regular rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-amber-800 dark:text-amber-200"
              >
                Showing cached summary data. Full details could not be refreshed:{" "}
                {getAttendanceLoadErrorMessage(detailQuery.error)}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-muted/40 p-4">
              <div className="space-y-1">
                <p className="body-xs-medium text-muted-foreground">
                  Recorded status
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <LiveAttendanceStatusBadge status={record.status} />
                  {record.corrected ? (
                    <span className="body-xs-medium rounded-full bg-blue-500/10 px-2 py-0.5 text-blue-700 dark:text-blue-300">
                      Manually corrected
                    </span>
                  ) : null}
                </div>
              </div>

              {record.calculated_status &&
              record.calculated_status !== record.status ? (
                <div className="space-y-1">
                  <p className="body-xs-medium text-muted-foreground">
                    Calculated status
                  </p>
                  <LiveAttendanceStatusBadge status={record.calculated_status} />
                </div>
              ) : null}

              <div className="space-y-1 text-left sm:text-right">
                <p className="body-xs-medium text-muted-foreground">
                  Scheduled window
                </p>
                {(() => {
                  const window = formatAttendanceScheduledWindow(
                    record,
                    fallbackTimeZone,
                  );

                  return (
                    <p className="body-sm-medium text-foreground">
                      {window.dateLabel} · {window.rangeLabel}
                    </p>
                  );
                })()}
              </div>
            </div>

            <section aria-label="Timestamps and lateness">
              <h3 className="body-xs-medium mb-2.5 uppercase tracking-wide text-muted-foreground">
                Timing &amp; lateness
              </h3>

              <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <DetailMetric
                  label="First verified join"
                  value={formatAttendanceTimestamp(record.first_join_at, timeZone)}
                />
                <DetailMetric
                  label="Last leave"
                  value={formatAttendanceTimestamp(record.last_leave_at, timeZone)}
                />
                <DetailMetric
                  label="Finalized at"
                  value={formatAttendanceTimestamp(record.finalized_at, timeZone)}
                />
                <DetailMetric
                  label="Raw lateness"
                  value={formatAttendanceLateSeconds(record.raw_late_seconds)}
                />
                <DetailMetric
                  label="Counted lateness"
                  value={formatAttendanceLateSeconds(record.counted_late_seconds)}
                />
                <DetailMetric
                  label="Early leave"
                  value={formatAttendanceDurationSeconds(
                    record.early_leave_seconds,
                  )}
                />
              </dl>
            </section>

            <section aria-label="Connection and participation breakdown">
              <h3 className="body-xs-medium mb-1 uppercase tracking-wide text-muted-foreground">
                Connection &amp; participation breakdown
              </h3>
              <p className="body-xs-regular mb-2.5 text-muted-foreground">
                Connected time reflects verified connection intervals only, not
                productive work. Idle and audio/video times are tracked separately.
              </p>

              <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <DetailMetric
                  label="Connected"
                  value={formatAttendanceDurationSeconds(
                    record.connected_seconds,
                  )}
                />
                <DetailMetric
                  label="Disconnected"
                  value={formatAttendanceDurationSeconds(
                    record.disconnected_seconds,
                  )}
                />
                <DetailMetric
                  label="Disconnect count"
                  value={
                    record.disconnect_count !== null
                      ? String(record.disconnect_count)
                      : "—"
                  }
                />
                <DetailMetric
                  label="Breaks"
                  value={formatAttendanceDurationSeconds(record.break_seconds)}
                />
                <DetailMetric
                  label="Idle time"
                  value={formatAttendanceDurationSeconds(record.idle_seconds)}
                />
                <DetailMetric
                  label="Audio / Video"
                  value={`${formatAttendanceDurationSeconds(record.audio_seconds)} / ${formatAttendanceDurationSeconds(record.video_seconds)}`}
                />
              </dl>
            </section>

            <section aria-label="Correction history">
              <h3 className="body-xs-medium mb-2.5 uppercase tracking-wide text-muted-foreground">
                Correction history ({record.corrections.length})
              </h3>

              {record.corrections.length === 0 ? (
                <p className="body-sm-regular rounded-xl border border-dashed border-border bg-muted/30 px-4 py-3 text-muted-foreground">
                  No manual corrections have been recorded for this session.
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {record.corrections.map((correction) => (
                    <li
                      key={correction.id}
                      className="rounded-xl border border-border bg-card p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <LiveAttendanceStatusBadge status={correction.status} />
                          {correction.counted_late_seconds !== null ? (
                            <span className="body-xs-regular text-muted-foreground">
                              Counted late:{" "}
                              {formatAttendanceLateSeconds(
                                correction.counted_late_seconds,
                              )}
                            </span>
                          ) : null}
                        </div>

                        <span className="body-xs-regular text-muted-foreground">
                          {formatAttendanceTimestamp(
                            correction.created_at,
                            timeZone,
                          )}
                        </span>
                      </div>

                      {correction.reason ? (
                        <p className="body-sm-regular mt-2 text-foreground">
                          {correction.reason}
                        </p>
                      ) : null}

                      {correction.corrected_by?.name ? (
                        <p className="body-xs-regular mt-1 text-muted-foreground">
                          Corrected by {correction.corrected_by.name}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {record.events.length > 0 ? (
              <section aria-label="Recorded events">
                <h3 className="body-xs-medium mb-2.5 uppercase tracking-wide text-muted-foreground">
                  Event log ({record.events.length})
                </h3>

                <ul className="max-h-48 space-y-1.5 overflow-y-auto rounded-xl border border-border bg-muted/30 p-3">
                  {record.events.map((event, index) => (
                    <li
                      key={index}
                      className="body-xs-regular font-mono break-all text-muted-foreground"
                    >
                      {typeof event === "string" ? event : JSON.stringify(event)}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-border pt-4">
              {canCorrect ? (
                <Button
                  type="button"
                  size="48"
                  onClick={() => onCorrect(record)}
                  className="h-10! w-auto! rounded-lg px-4 text-sm! font-medium!"
                >
                  <FileEdit aria-hidden="true" className="size-4" />
                  Correct record
                </Button>
              ) : canRequestReview ? (
                <Button
                  type="button"
                  size="48"
                  onClick={() => onRequestReview(record)}
                  className="h-10! w-auto! rounded-lg px-4 text-sm! font-medium!"
                >
                  <MessageSquarePlus aria-hidden="true" className="size-4" />
                  Request review
                </Button>
              ) : null}

              <Button
                type="button"
                variant="outline"
                size="48"
                onClick={onClose}
                className="h-10! w-auto! rounded-lg border-border px-5 text-sm! font-medium! text-foreground!"
              >
                Close
              </Button>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function DetailMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card px-3.5 py-3">
      <dt className="body-xs-regular text-muted-foreground">{label}</dt>
      <dd className="body-sm-medium mt-0.5 tabular-nums text-foreground">
        {value}
      </dd>
    </div>
  );
}
