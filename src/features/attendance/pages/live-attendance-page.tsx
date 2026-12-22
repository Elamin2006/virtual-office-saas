"use client";

import { useQueryClient } from "@tanstack/react-query";
import { CircleAlert, CircleCheck, Download, Info } from "lucide-react";
import { useEffect, useState } from "react";

import { SchedulePageHeader } from "@/components/shared/schedule-page-header";
import { exportAttendanceCsv } from "@/features/attendance/api/attendance-api";
import { AttendanceErrorState } from "@/features/attendance/components/attendance-error-state";
import { LiveAttendanceCorrectionDialog } from "@/features/attendance/components/live-attendance-correction-dialog";
import { LiveAttendanceDetailDialog } from "@/features/attendance/components/live-attendance-detail-dialog";
import { LiveAttendanceSkeleton } from "@/features/attendance/components/live-attendance-skeleton";
import { LiveAttendanceTable } from "@/features/attendance/components/live-attendance-table";
import { LiveCorrectionRequestDialog } from "@/features/attendance/components/live-correction-request-dialog";
import { LiveCorrectionRequestsPanel } from "@/features/attendance/components/live-correction-requests-panel";
import {
  useAttendanceList,
  useCreateAttendanceCorrection,
  useCreateCorrectionRequest,
} from "@/features/attendance/hooks/use-attendance";
import {
  formatAttendanceScheduledWindow,
  getAttendanceActionErrorMessage,
  getAttendanceLoadErrorMessage,
  getAttendanceMemberName,
} from "@/features/attendance/lib/attendance-display";
import type {
  AttendanceSessionRecord,
  CreateAttendanceCorrectionPayload,
} from "@/features/attendance/types/attendance.types";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

type AttendanceTab = "records" | "requests";

interface LiveAttendancePageProps {
  organizationId: string;
  organizationName: string;
  timeZone: string | null;
  title: string;
  description: string;
  canCorrect: boolean;
  canRequestReview: boolean;
  canExportCsv: boolean;
}

export function LiveAttendancePage({
  organizationId,
  organizationName,
  timeZone,
  title,
  description,
  canCorrect,
  canRequestReview,
  canExportCsv,
}: LiveAttendancePageProps) {
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState<AttendanceTab>("records");
  const [detailTargetId, setDetailTargetId] = useState<string | null>(null);
  const [detailFallbackRecord, setDetailFallbackRecord] =
    useState<AttendanceSessionRecord | null>(null);
  const [correctionTarget, setCorrectionTarget] =
    useState<AttendanceSessionRecord | null>(null);
  const [requestTarget, setRequestTarget] =
    useState<AttendanceSessionRecord | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: "success" | "error";
    message: string;
  } | null>(null);

  const attendanceQuery = useAttendanceList(organizationId);
  const correctionMutation = useCreateAttendanceCorrection(organizationId);
  const requestMutation = useCreateCorrectionRequest(organizationId);

  const unauthorizedError = [
    attendanceQuery.error,
    correctionMutation.error,
    requestMutation.error,
  ].find((error) => isApiError(error) && error.status === 401);

  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  const records = attendanceQuery.data?.items ?? [];

  async function handleExportCsv() {
    if (!canExportCsv || isExporting) {
      return;
    }

    setFeedback(null);
    setIsExporting(true);

    try {
      const { blob, filename } = await exportAttendanceCsv(organizationId);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");

      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);

      setFeedback({
        tone: "success",
        message: `Downloaded ${filename} for ${organizationName}.`,
      });
    } catch (error) {
      if (isApiError(error) && error.status === 401) {
        void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
      }

      setFeedback({
        tone: "error",
        message: getAttendanceActionErrorMessage(
          error,
          "The CSV export could not be downloaded. Please try again.",
        ),
      });
    } finally {
      setIsExporting(false);
    }
  }

  function openDetailDialog(record: AttendanceSessionRecord) {
    setFeedback(null);
    setDetailFallbackRecord(record);
    setDetailTargetId(record.id);
  }

  function openDetailById(attendanceSessionId: string) {
    setFeedback(null);
    const cached =
      records.find((record) => record.id === attendanceSessionId) ?? null;
    setDetailFallbackRecord(cached);
    setDetailTargetId(attendanceSessionId);
  }

  function openCorrectionDialog(record: AttendanceSessionRecord) {
    if (!canCorrect) {
      return;
    }

    setFeedback(null);
    setDetailTargetId(null);
    setDetailFallbackRecord(null);
    setCorrectionTarget(record);
  }

  function openRequestDialog(record: AttendanceSessionRecord) {
    if (!canRequestReview) {
      return;
    }

    setFeedback(null);
    setDetailTargetId(null);
    setDetailFallbackRecord(null);
    setRequestTarget(record);
  }

  async function handleSubmitCorrection(
    payload: CreateAttendanceCorrectionPayload,
  ) {
    if (!correctionTarget) {
      return;
    }

    const target = correctionTarget;

    await correctionMutation.mutateAsync({
      attendanceSessionId: target.id,
      payload,
    });

    setCorrectionTarget(null);
    setFeedback({
      tone: "success",
      message: `Saved manual correction for ${getAttendanceMemberName(target)}. The change is recorded in the audit trail.`,
    });
  }

  async function handleSubmitRequest(reason: string) {
    if (!requestTarget) {
      return;
    }

    await requestMutation.mutateAsync({
      attendance_session_id: requestTarget.id,
      reason,
    });

    setRequestTarget(null);
    setFeedback({
      tone: "success",
      message:
        "Your review request was submitted to your organization admins.",
    });
  }

  if (attendanceQuery.isPending && activeTab === "records") {
    return <LiveAttendanceSkeleton />;
  }

  if (
    activeTab === "records" &&
    attendanceQuery.isError &&
    !attendanceQuery.data
  ) {
    const error = attendanceQuery.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <SchedulePageHeader title={title} description={description} />

        <AttendanceErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load attendance"
          }
          message={getAttendanceLoadErrorMessage(error)}
          isUnauthorized={isUnauthorized}
          onRetry={() => void attendanceQuery.refetch()}
          isRetrying={attendanceQuery.isFetching}
        />
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <SchedulePageHeader
        title={title}
        description={description}
        actions={
          canExportCsv ? (
            <button
              type="button"
              onClick={() => void handleExportCsv()}
              disabled={isExporting}
              aria-busy={isExporting}
              className={cn(
                "body-sm-medium inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60",
                FOCUS_RING_CLASSES,
              )}
            >
              <Download
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.75}
              />
              {isExporting ? "Exporting…" : "Export CSV"}
            </button>
          ) : undefined
        }
      />

      <div
        role="group"
        aria-label="Attendance views"
        className="inline-flex w-fit items-center gap-1 rounded-xl border border-border bg-muted/60 p-1"
      >
        {(
          [
            { value: "records", label: "Attendance records" },
            {
              value: "requests",
              label: canCorrect ? "Review queue" : "My review requests",
            },
          ] as const
        ).map((tab) => {
          const isActive = tab.value === activeTab;

          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setFeedback(null);
                setActiveTab(tab.value);
              }}
              className={cn(
                "body-sm-medium rounded-lg px-4 py-2 whitespace-nowrap transition-colors",
                FOCUS_RING_CLASSES,
                isActive
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {feedback ? (
        <div
          role={feedback.tone === "error" ? "alert" : "status"}
          className={cn(
            "flex items-start gap-2.5 rounded-lg border px-3.5 py-3",
            feedback.tone === "error"
              ? "border-destructive/30 bg-destructive/10 text-destructive"
              : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
          )}
        >
          {feedback.tone === "error" ? (
            <CircleAlert
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0"
            />
          ) : (
            <CircleCheck
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0"
            />
          )}
          <p className="body-sm-regular">{feedback.message}</p>
        </div>
      ) : null}

      {activeTab === "requests" ? (
        <LiveCorrectionRequestsPanel
          organizationId={organizationId}
          timeZone={timeZone}
          canManage={canCorrect}
          onReviewAttendance={openDetailById}
        />
      ) : (
        <>
          <div className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/40 px-4 py-3 text-muted-foreground">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <p className="body-xs-regular">
              Showing records returned by{" "}
              <code className="font-mono">GET /orgs/{"{organization}"}/attendance</code>.
              Date-range filter parameters and summary KPI metric fields are not
              formally documented in the API specification yet, so summary cards
              and undocumented filters are omitted rather than fabricated.
            </p>
          </div>

          <section
            aria-label="Attendance records"
            className="rounded-2xl border border-border bg-card p-4 sm:p-5"
          >
            {attendanceQuery.isError && attendanceQuery.data ? (
              <div className="mb-4">
                <AttendanceErrorState
                  title="Unable to refresh attendance"
                  message={getAttendanceLoadErrorMessage(attendanceQuery.error)}
                  onRetry={() => void attendanceQuery.refetch()}
                  isRetrying={attendanceQuery.isFetching}
                />
              </div>
            ) : null}

            <LiveAttendanceTable
              records={records}
              fallbackTimeZone={timeZone}
              canCorrect={canCorrect}
              canRequestReview={canRequestReview}
              onViewDetails={openDetailDialog}
              onCorrect={openCorrectionDialog}
              onRequestReview={openRequestDialog}
            />
          </section>
        </>
      )}

      {detailTargetId ? (
        <LiveAttendanceDetailDialog
          key={detailTargetId}
          organizationId={organizationId}
          attendanceSessionId={detailTargetId}
          fallbackRecord={detailFallbackRecord}
          fallbackTimeZone={timeZone}
          canCorrect={canCorrect}
          canRequestReview={canRequestReview}
          onClose={() => {
            setDetailTargetId(null);
            setDetailFallbackRecord(null);
          }}
          onCorrect={openCorrectionDialog}
          onRequestReview={openRequestDialog}
        />
      ) : null}

      {correctionTarget ? (
        <LiveAttendanceCorrectionDialog
          key={correctionTarget.id}
          memberLabel={getAttendanceMemberName(correctionTarget)}
          currentStatus={correctionTarget.status}
          currentCountedLateSeconds={correctionTarget.counted_late_seconds}
          isSubmitting={correctionMutation.isPending}
          onClose={() => setCorrectionTarget(null)}
          onSubmitPayload={handleSubmitCorrection}
        />
      ) : null}

      {requestTarget ? (
        <LiveCorrectionRequestDialog
          key={requestTarget.id}
          sessionSummary={(() => {
            const window = formatAttendanceScheduledWindow(
              requestTarget,
              timeZone,
            );
            return `${window.dateLabel} · ${window.rangeLabel}`;
          })()}
          isSubmitting={requestMutation.isPending}
          onClose={() => setRequestTarget(null)}
          onSubmitReason={handleSubmitRequest}
        />
      ) : null}
    </div>
  );
}
