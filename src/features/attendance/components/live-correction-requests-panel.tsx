"use client";

import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Eye, XCircle } from "lucide-react";
import { useEffect, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { AttendanceErrorState } from "@/features/attendance/components/attendance-error-state";
import {
  CorrectionRequestStatusBadge,
  LiveAttendanceStatusBadge,
} from "@/features/attendance/components/live-attendance-status-badge";
import { LiveDismissRequestDialog } from "@/features/attendance/components/live-dismiss-request-dialog";
import {
  useCorrectionRequests,
  useDismissCorrectionRequest,
} from "@/features/attendance/hooks/use-attendance";
import {
  CORRECTION_REQUEST_STATUS_DISPLAY,
  formatAttendanceTimestamp,
  getAttendanceLoadErrorMessage,
} from "@/features/attendance/lib/attendance-display";
import {
  CORRECTION_REQUEST_STATUSES,
  type CorrectionRequestRecord,
  type CorrectionRequestStatus,
} from "@/features/attendance/types/attendance.types";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const ALL_STATUSES_VALUE = "all";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const STATUS_OPTIONS = [
  { value: ALL_STATUSES_VALUE, label: "All requests" },
  ...CORRECTION_REQUEST_STATUSES.map((status) => ({
    value: status,
    label: CORRECTION_REQUEST_STATUS_DISPLAY[status].label,
  })),
];

interface LiveCorrectionRequestsPanelProps {
  organizationId: string;
  timeZone: string | null;
  canManage: boolean;
  onReviewAttendance: (attendanceSessionId: string) => void;
}

export function LiveCorrectionRequestsPanel({
  organizationId,
  timeZone,
  canManage,
  onReviewAttendance,
}: LiveCorrectionRequestsPanelProps) {
  const queryClient = useQueryClient();

  const [statusFilter, setStatusFilter] = useState<string>(ALL_STATUSES_VALUE);
  const [dismissTarget, setDismissTarget] =
    useState<CorrectionRequestRecord | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const selectedStatus: CorrectionRequestStatus | null =
    statusFilter === ALL_STATUSES_VALUE
      ? null
      : (statusFilter as CorrectionRequestStatus);

  const requestsQuery = useCorrectionRequests(organizationId, {
    status: selectedStatus,
  });
  const dismissMutation = useDismissCorrectionRequest(organizationId);

  const unauthorizedError = [requestsQuery.error, dismissMutation.error].find(
    (error) => isApiError(error) && error.status === 401,
  );

  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  const items = requestsQuery.data?.items ?? [];
  const selectedOption = STATUS_OPTIONS.find(
    (option) => option.value === statusFilter,
  );

  async function handleConfirmDismiss(reason: string | null) {
    if (!dismissTarget) {
      return;
    }

    await dismissMutation.mutateAsync({
      correctionRequestId: dismissTarget.id,
      payload: { reason },
    });

    const requesterName =
      dismissTarget.requested_by?.name || "the member";
    setDismissTarget(null);
    setFeedback(`Dismissed review request from ${requesterName}.`);
  }

  return (
    <section
      aria-label="Attendance review requests"
      className="rounded-2xl border border-border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            {canManage ? "Review queue" : "My review requests"}
          </h2>

          <p className="body-xs-regular mt-0.5 text-muted-foreground">
            {canManage
              ? "Review attendance requests submitted by members. Applying a correction resolves pending requests automatically."
              : "Track attendance review requests you have submitted to your organization admins."}
          </p>
        </div>

        <Select
          value={statusFilter}
          onValueChange={(next) => {
            if (typeof next === "string") {
              setFeedback(null);
              setStatusFilter(next);
            }
          }}
        >
          <SelectTrigger
            aria-label="Filter review requests by status"
            className="body-sm-regular h-10 w-full rounded-lg border-border bg-card px-3.5 text-foreground sm:w-44"
          >
            <span>{selectedOption?.label ?? "All requests"}</span>
          </SelectTrigger>

          <SelectContent>
            {STATUS_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {feedback ? (
        <div
          role="status"
          className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
          <p className="body-sm-regular">{feedback}</p>
        </div>
      ) : null}

      <div className="mt-4">
        {requestsQuery.isPending ? (
          <div className="space-y-3" aria-busy="true">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="h-24 w-full rounded-xl" />
            ))}
          </div>
        ) : requestsQuery.isError ? (
          <AttendanceErrorState
            title={
              isApiError(requestsQuery.error) &&
              requestsQuery.error.status === 401
                ? "Session expired"
                : isApiError(requestsQuery.error) &&
                    requestsQuery.error.status === 403
                  ? "Access denied"
                  : "Unable to load review requests"
            }
            message={getAttendanceLoadErrorMessage(requestsQuery.error)}
            isUnauthorized={
              isApiError(requestsQuery.error) &&
              requestsQuery.error.status === 401
            }
            onRetry={() => void requestsQuery.refetch()}
            isRetrying={requestsQuery.isFetching}
          />
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center">
            <p className="body-md-medium font-semibold text-foreground">
              No review requests found
            </p>
            <p className="body-sm-regular mt-1 text-muted-foreground">
              {selectedStatus
                ? `There are no ${CORRECTION_REQUEST_STATUS_DISPLAY[selectedStatus].label.toLowerCase()} requests right now.`
                : "Submitted attendance review requests will appear here."}
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {items.map((request) => {
              const requesterName =
                request.requested_by?.name || "Unknown member";
              const attendanceRef = request.attendance;
              const requestTimeZone = attendanceRef?.timezone ?? timeZone;

              return (
                <li
                  key={request.id}
                  className="rounded-xl border border-border bg-muted/25 p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <CorrectionRequestStatusBadge status={request.status} />

                        {attendanceRef?.status ? (
                          <LiveAttendanceStatusBadge
                            status={attendanceRef.status}
                          />
                        ) : null}

                        <span className="body-xs-regular text-muted-foreground">
                          {formatAttendanceTimestamp(
                            request.created_at,
                            requestTimeZone,
                          )}
                        </span>
                      </div>

                      <p className="body-sm-medium font-semibold text-foreground">
                        {requesterName}
                        {attendanceRef?.schedule_name
                          ? ` · ${attendanceRef.schedule_name}`
                          : ""}
                      </p>

                      {attendanceRef?.starts_at ? (
                        <p className="body-xs-regular text-muted-foreground">
                          Session:{" "}
                          {formatAttendanceTimestamp(
                            attendanceRef.starts_at,
                            requestTimeZone,
                          )}
                        </p>
                      ) : null}

                      {request.reason ? (
                        <p className="body-sm-regular text-foreground/90">
                          {request.reason}
                        </p>
                      ) : null}

                      {request.resolved_at ? (
                        <p className="body-xs-regular text-muted-foreground">
                          Resolved{" "}
                          {formatAttendanceTimestamp(
                            request.resolved_at,
                            requestTimeZone,
                          )}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {attendanceRef?.id ? (
                        <button
                          type="button"
                          onClick={() => onReviewAttendance(attendanceRef.id)}
                          className={cn(
                            "body-xs-medium inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-foreground transition-colors hover:bg-muted",
                            FOCUS_RING_CLASSES,
                          )}
                        >
                          <Eye aria-hidden="true" className="size-3.5" />
                          {canManage && request.status === "pending"
                            ? "Review & correct"
                            : "View record"}
                        </button>
                      ) : null}

                      {canManage && request.status === "pending" ? (
                        <button
                          type="button"
                          onClick={() => {
                            setFeedback(null);
                            setDismissTarget(request);
                          }}
                          className={cn(
                            "body-xs-medium inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                            FOCUS_RING_CLASSES,
                          )}
                        >
                          <XCircle aria-hidden="true" className="size-3.5" />
                          Dismiss
                        </button>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {dismissTarget ? (
        <LiveDismissRequestDialog
          requesterName={dismissTarget.requested_by?.name || "this member"}
          isSubmitting={dismissMutation.isPending}
          onClose={() => setDismissTarget(null)}
          onConfirm={handleConfirmDismiss}
        />
      ) : null}
    </section>
  );
}
