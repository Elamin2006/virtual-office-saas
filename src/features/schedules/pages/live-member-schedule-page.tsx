"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { SchedulePageHeader } from "@/components/shared/schedule-page-header";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import type { ScheduledSessionRecord } from "@/features/schedules/api/schedules-api";
import { ScheduledSessionDetailDialog } from "@/features/schedules/components/scheduled-session-detail-dialog";
import { ScheduledSessionRow } from "@/features/schedules/components/scheduled-session-row";
import { ScheduledSessionsPanelSkeleton } from "@/features/schedules/components/scheduled-sessions-panel-skeleton";
import {
  ScheduleWeekToggle,
  type ScheduleWeekValue,
} from "@/features/schedules/components/schedule-week-toggle";
import { SchedulesErrorState } from "@/features/schedules/components/schedules-error-state";
import { SchedulesPagination } from "@/features/schedules/components/schedules-pagination";
import {
  useScheduledSessions,
} from "@/features/schedules/hooks/use-schedules";
import {
  formatDateString,
  formatScheduleTimeZoneLabel,
  getSessionsLoadErrorMessage,
  getScheduleWeekRange,
} from "@/features/schedules/lib/schedule-display";
import { isApiError } from "@/lib/api/errors";

interface LiveMemberSchedulePageProps {
  organizationId: string;
  timeZone: string | null;
  todayDate: string;
}

export function LiveMemberSchedulePage({
  organizationId,
  timeZone,
  todayDate,
}: LiveMemberSchedulePageProps) {
  const queryClient = useQueryClient();

  const [week, setWeek] = useState<ScheduleWeekValue>("this");
  const [page, setPage] = useState(1);
  const [detailsSessionId, setDetailsSessionId] = useState<string | null>(null);

  const weekOffset = week === "this" ? 0 : 1;
  const weekRange = getScheduleWeekRange(todayDate, weekOffset);
  const weekDates = new Set(weekRange.days.map((day) => day.date));

  const sessionsQuery = useScheduledSessions(organizationId, {
    from: weekRange.from,
    to: weekRange.to,
    page,
  });

  const unauthorizedError = [sessionsQuery.error].find(
    (error) => isApiError(error) && error.status === 401,
  );

  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  const items = sessionsQuery.data?.items ?? [];
  const meta = sessionsQuery.data?.meta ?? null;
  const timeZoneLabel = formatScheduleTimeZoneLabel(null, timeZone);

  const sessionsByDate = new Map<string, ScheduledSessionRecord[]>();

  for (const session of items) {
    const dateKey = session.local_date;
    const existing = sessionsByDate.get(dateKey);

    if (existing) {
      existing.push(session);
    } else {
      sessionsByDate.set(dateKey, [session]);
    }
  }

  for (const daySessions of sessionsByDate.values()) {
    daySessions.sort((first, second) => {
      if (first.starts_at < second.starts_at) {
        return -1;
      }

      if (first.starts_at > second.starts_at) {
        return 1;
      }

      return 0;
    });
  }

  // Sessions can carry a timezone override, so their local date may fall on
  // an adjacent day relative to the organization week. Surface those dates
  // instead of hiding returned sessions.
  const extraDates = Array.from(sessionsByDate.keys())
    .filter((date) => !weekDates.has(date))
    .sort();

  function handleWeekChange(nextWeek: ScheduleWeekValue) {
    setWeek(nextWeek);
    setPage(1);
  }

  function renderWeekContent() {
    if (sessionsQuery.isPending) {
      return <ScheduledSessionsPanelSkeleton />;
    }

    if (sessionsQuery.isError && !sessionsQuery.data) {
      const error = sessionsQuery.error;
      const isUnauthorized = isApiError(error) && error.status === 401;
      const isForbidden = isApiError(error) && error.status === 403;

      return (
        <SchedulesErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load your schedule"
          }
          message={getSessionsLoadErrorMessage(error)}
          isUnauthorized={isUnauthorized}
          onRetry={() => void sessionsQuery.refetch()}
          isRetrying={sessionsQuery.isFetching}
        />
      );
    }

    const totalSessions = meta?.total ?? items.length;

    if (items.length === 0) {
      return (
        <section className="rounded-2xl border border-dashed border-border bg-card px-6 py-10 text-center">
          <p className="body-md-medium font-semibold text-foreground">
            No scheduled sessions this week
          </p>
          <p className="body-sm-regular mt-1 text-muted-foreground">
            Sessions generated from your schedules will appear here once they
            are scheduled.
          </p>
        </section>
      );
    }

    return (
      <div className="flex flex-col gap-4">
        {sessionsQuery.isError && sessionsQuery.data ? (
          <DashboardErrorState
            compact
            title="Unable to refresh your schedule"
            message={getSessionsLoadErrorMessage(sessionsQuery.error)}
            onRetry={() => void sessionsQuery.refetch()}
            isRetrying={sessionsQuery.isFetching}
          />
        ) : null}

        {weekRange.days.map((day) => {
          const daySessions = sessionsByDate.get(day.date) ?? [];
          const dateLabel = formatDateString(day.date, {
            includeYear: false,
          });

          return (
            <section
              key={day.date}
              aria-label={`${day.weekdayShort} ${dateLabel ?? day.date}`}
              className="rounded-2xl border border-border bg-muted/20 p-3 sm:p-4"
            >
              <header className="flex flex-wrap items-center gap-2 px-1">
                <h2 className="body-sm-medium font-semibold text-foreground">
                  {day.weekdayShort} · {dateLabel ?? day.date}
                </h2>

                {day.isToday ? (
                  <span className="body-xs-medium inline-flex w-fit items-center rounded-full bg-[var(--form-focus-shadow)] px-2.5 py-0.5 text-[var(--action-primary-default)]">
                    Today
                  </span>
                ) : null}

                <span className="body-xs-regular text-muted-foreground">
                  {daySessions.length}{" "}
                  {daySessions.length === 1 ? "session" : "sessions"}
                </span>
              </header>

              {daySessions.length === 0 ? (
                <p className="body-sm-regular mt-3 rounded-xl border border-dashed border-border bg-card px-4 py-4 text-center text-muted-foreground">
                  No sessions scheduled on this day.
                </p>
              ) : (
                <ul className="mt-3 flex flex-col gap-2.5">
                  {daySessions.map((session) => (
                    <ScheduledSessionRow
                      key={session.id}
                      session={session}
                      fallbackTimeZone={timeZone}
                      showDate={false}
                      onOpenDetails={(target) =>
                        setDetailsSessionId(target.id)
                      }
                    />
                  ))}
                </ul>
              )}
            </section>
          );
        })}

        {extraDates.map((date) => {
          const daySessions = sessionsByDate.get(date) ?? [];
          const dateLabel =
            formatDateString(date, { includeWeekday: true }) ?? date;

          return (
            <section
              key={date}
              aria-label={dateLabel}
              className="rounded-2xl border border-border bg-muted/20 p-3 sm:p-4"
            >
              <header className="flex flex-wrap items-center gap-2 px-1">
                <h2 className="body-sm-medium font-semibold text-foreground">
                  {dateLabel}
                </h2>

                <span className="body-xs-regular text-muted-foreground">
                  {daySessions.length}{" "}
                  {daySessions.length === 1 ? "session" : "sessions"}
                </span>
              </header>

              <ul className="mt-3 flex flex-col gap-2.5">
                {daySessions.map((session) => (
                  <ScheduledSessionRow
                    key={session.id}
                    session={session}
                    fallbackTimeZone={timeZone}
                    showDate={false}
                    onOpenDetails={(target) => setDetailsSessionId(target.id)}
                  />
                ))}
              </ul>
            </section>
          );
        })}

        {meta && totalSessions > items.length ? (
          <div className="rounded-2xl border border-border bg-card px-4 pb-4 sm:px-5">
            <SchedulesPagination
              meta={meta}
              itemCount={items.length}
              singular="session"
              plural="sessions"
              isFetching={sessionsQuery.isFetching}
              onPageChange={setPage}
            />
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <SchedulePageHeader
        title="My schedule"
        description={`Your scheduled sessions in ${timeZoneLabel}. Exceptions mark affected sessions as excused.`}
        actions={<ScheduleWeekToggle value={week} onChange={handleWeekChange} />}
      />

      {renderWeekContent()}

      {detailsSessionId ? (
        <ScheduledSessionDetailDialog
          key={detailsSessionId}
          organizationId={organizationId}
          sessionId={detailsSessionId}
          fallbackTimeZone={timeZone}
          onClose={() => setDetailsSessionId(null)}
        />
      ) : null}
    </div>
  );
}
