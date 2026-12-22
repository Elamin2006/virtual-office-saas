"use client";

import { Video } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { PATHS } from "@/lib/paths";

import type { DashboardRecording } from "@/features/dashboard/api/dashboard-api";
import {
  DashboardBannerSkeleton,
  DashboardEmptyState,
  DashboardErrorState,
  DashboardListSkeleton,
  DashboardStatSkeleton,
} from "@/features/dashboard/components/dashboard-state";
import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import {
  useMentorship,
  useRecordings,
  useScheduledSessions,
} from "@/features/dashboard/hooks/use-dashboard-queries";
import {
  formatDuration,
  formatShortDate,
  getDashboardErrorMessage,
  getSafeExternalUrl,
  getTimeOfDayGreetingInTimeZone,
  parseDateValue,
} from "@/features/dashboard/lib/dashboard-formatters";
import {
  getNextScheduledSession,
  getOwnExpectedSessions,
  getSessionEndTimestamp,
} from "@/features/dashboard/lib/dashboard-sessions";
import { DashboardHomeHeader } from "@/features/dashboard-home/components/dashboard-home-header";
import { DashboardSectionCard } from "@/features/dashboard-home/components/dashboard-section-card";
import { DashboardSectionLink } from "@/features/dashboard-home/components/dashboard-section-link";
import { DashboardSessionBanner } from "@/features/dashboard-home/components/dashboard-session-banner";
import { DashboardStatCard } from "@/features/dashboard-home/components/dashboard-stat-card";
import { DashboardStatusPill } from "@/features/dashboard-home/components/dashboard-status-pill";
import { STUDENT_DASHBOARD_MOCK } from "@/features/dashboard-home/data/dashboard-home-mock";
import {
  toDashboardHeroSession,
  toDashboardSessionItem,
} from "@/features/dashboard-home/lib/session-display";
import { useProfileIdentity } from "@/features/profile/hooks/use-profile-identity";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const VIRTUAL_OFFICE_HREF = `${PATHS.dashboard}/virtual-office`;
const SCHEDULES_HREF = `${PATHS.dashboard}/schedules`;

const DEMO_ATTENDANCE_RATE_STAT =
  STUDENT_DASHBOARD_MOCK.stats.find((stat) => stat.id === "attendance-rate") ??
  STUDENT_DASHBOARD_MOCK.stats[0];

const DEMO_TIMES_LATE_STAT =
  STUDENT_DASHBOARD_MOCK.stats.find((stat) => stat.id === "times-late") ??
  STUDENT_DASHBOARD_MOCK.stats[1];

const DEMO_CONNECTED_HOURS_STAT =
  STUDENT_DASHBOARD_MOCK.stats.find((stat) => stat.id === "connected-hours") ??
  STUDENT_DASHBOARD_MOCK.stats[2];

function getRecordingTitle(
  recording: DashboardRecording,
  timeZone: string | null,
): string {
  const roomName = recording.room_name?.trim() || "Recorded session";
  const startedDate = parseDateValue(recording.started_at);

  return startedDate
    ? `${roomName}, ${formatShortDate(startedDate, timeZone)}`
    : roomName;
}

function getRecordingDetail(recording: DashboardRecording): string {
  const duration = formatDuration(recording.duration_seconds);

  if (duration) {
    return duration;
  }

  return recording.upload_status === "uploaded"
    ? "Duration unavailable"
    : `Upload ${recording.upload_status}`;
}

export function StudentDashboard() {
  const dashboard = useDashboardContext();
  const identity = useProfileIdentity();
  const isDemoSession = dashboard.isDemoSession;
  const liveOrganizationId = isDemoSession ? null : dashboard.organizationId;
  const activeMembershipId = isDemoSession
    ? null
    : dashboard.activeMembershipId;
  const timeZone = dashboard.timeZone;
  const todayDate = dashboard.todayDate;

  const sessionsQuery = useScheduledSessions(liveOrganizationId, {
    from: todayDate,
    to: todayDate,
    membershipId: activeMembershipId,
  });
  const mentorshipQuery = useMentorship(liveOrganizationId);
  const recordingsQuery = useRecordings(liveOrganizationId);

  const greeting = `${getTimeOfDayGreetingInTimeZone(new Date(), timeZone)}${
    identity.firstName ? `, ${identity.firstName}` : ""
  }`;

  if (isDemoSession) {
    const data = STUDENT_DASHBOARD_MOCK;

    return (
      <div className="mx-auto w-full max-w-[1600px] space-y-6">
        <DashboardHomeHeader greeting={data.greeting} subtitle={data.subtitle} />

        <DashboardSessionBanner session={data.nextSession} />

        <section
          aria-label="My attendance summary"
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {data.stats.map((stat) => (
            <DashboardStatCard key={stat.id} stat={stat} isDemo />
          ))}
        </section>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <DashboardSectionCard
            title={data.scheduleTitle}
            isDemo
            action={
              <DashboardSectionLink href={data.scheduleHref}>
                Full schedule
              </DashboardSectionLink>
            }
          >
            <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex min-w-0 items-stretch gap-3.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "w-0.75 shrink-0 rounded-full",
                    data.todaySchedule.accentClassName,
                  )}
                />

                <div className="min-w-0 py-0.5">
                  <p className="body-sm-medium text-foreground">
                    {data.todaySchedule.title}
                  </p>

                  <p className="body-sm-regular mt-0.5 text-muted-foreground">
                    {data.todaySchedule.schedule}
                  </p>
                </div>
              </div>

              <DashboardStatusPill
                label={data.todaySchedule.statusLabel}
                tone={data.todaySchedule.statusTone}
              />
            </div>

            <p className="body-sm-regular mt-4 rounded-xl bg-muted/70 p-3.5 text-muted-foreground">
              {data.scheduleNote}
            </p>
          </DashboardSectionCard>

          <DashboardSectionCard
            title={data.mentorMessageTitle}
            isDemo
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "body-xs-medium flex size-9 shrink-0 items-center justify-center rounded-full text-white",
                  data.mentorMessage.avatarClassName,
                )}
              >
                {data.mentorMessage.initials}
              </span>

              <div className="min-w-0">
                <p className="body-sm-medium text-foreground">
                  {data.mentorMessage.name}
                </p>

                <p className="body-xs-regular mt-0.5 text-muted-foreground">
                  {data.mentorMessage.timeLabel}
                </p>
              </div>
            </div>

            <p className="body-md-medium mt-4 text-foreground">
              {data.mentorMessage.message}
            </p>
          </DashboardSectionCard>

          <DashboardSectionCard
            title={data.recordingsTitle}
            isDemo
            action={
              <DashboardSectionLink href={data.recordingsHref}>
                All recordings
              </DashboardSectionLink>
            }
          >
            <ul className="divide-y divide-border">
              {data.recordings.map((recording) => (
                <li
                  key={recording.id}
                  className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300">
                      <Video
                        aria-hidden="true"
                        className="size-5"
                        strokeWidth={1.75}
                      />
                    </span>

                    <div className="min-w-0">
                      <p className="body-sm-medium truncate text-foreground">
                        {recording.title}
                      </p>

                      <p className="body-xs-regular mt-0.5 text-muted-foreground">
                        {recording.duration}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={data.recordingsHref}
                    aria-label={`Watch ${recording.title}`}
                    className={cn(
                      "body-sm-medium inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card px-4 text-foreground/80 transition-colors hover:bg-muted hover:text-foreground",
                      FOCUS_RING_CLASSES,
                    )}
                  >
                    watch
                  </Link>
                </li>
              ))}
            </ul>
          </DashboardSectionCard>
        </div>

        <p className="text-center text-[11px] text-muted-foreground">
          Dashboard preview · Schedule, attendance, and recording figures are
          static demonstration data.
        </p>
      </div>
    );
  }

  if (!liveOrganizationId) {
    return (
      <div className="mx-auto w-full max-w-[1600px] space-y-6">
        <DashboardHomeHeader
          greeting={greeting}
          subtitle="No active organization selected."
        />

        <DashboardSectionCard title="My schedule today">
          <DashboardEmptyState message="Select an active organization to load your schedule and recordings." />
        </DashboardSectionCard>
      </div>
    );
  }

  const nowMs = new Date().getTime();
  const ownSessions = getOwnExpectedSessions(
    sessionsQuery.data?.items ?? [],
    activeMembershipId,
  );
  const nextSession =
    sessionsQuery.isSuccess ? getNextScheduledSession(ownSessions, nowMs) : null;
  const remainingSessions = ownSessions.filter((session) => {
    const endsAt = getSessionEndTimestamp(session);

    return endsAt === null || endsAt > nowMs;
  }).length;

  let subtitle: string;

  if (mentorshipQuery.isPending) {
    subtitle = "Loading your teams…";
  } else if (mentorshipQuery.isError) {
    subtitle = "Some of your team details could not be loaded.";
  } else {
    const ownStudent = (mentorshipQuery.data.students ?? []).find(
      (student) => student.id === activeMembershipId,
    );
    const teams = (ownStudent?.teams ?? [])
      .map((team) => team.name?.trim())
      .filter((name): name is string => Boolean(name));
    const mentors = (mentorshipQuery.data.mentors ?? [])
      .map((mentor) => mentor.name?.trim())
      .filter((name): name is string => Boolean(name));

    const teamPart =
      teams.length > 0
        ? `Your team${teams.length > 1 ? "s" : ""}: ${teams.join(", ")}.`
        : "No team is linked to your member profile yet.";
    const mentorPart =
      mentors.length > 0
        ? `Mentors in your organization: ${mentors.join(", ")}.`
        : "No mentors are listed for your organization yet.";

    subtitle = `${teamPart} ${mentorPart}`.trim();
  }

  const sessionsErrorMessage = sessionsQuery.isError
    ? getDashboardErrorMessage(
        sessionsQuery.error,
        "Today's sessions could not be loaded. Try again.",
      )
    : null;
  const recordingsErrorMessage = recordingsQuery.isError
    ? getDashboardErrorMessage(
        recordingsQuery.error,
        "Recordings could not be loaded. Try again.",
      )
    : null;

  const recordings = [...(recordingsQuery.data?.items ?? [])]
    .sort((first, second) => {
      const firstTime = Date.parse(first.started_at);
      const secondTime = Date.parse(second.started_at);
      const safeFirst = Number.isNaN(firstTime) ? 0 : firstTime;
      const safeSecond = Number.isNaN(secondTime) ? 0 : secondTime;

      return safeSecond - safeFirst;
    })
    .slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <DashboardHomeHeader greeting={greeting} subtitle={subtitle} />

      {sessionsQuery.isPending ? (
        <DashboardBannerSkeleton />
      ) : sessionsErrorMessage ? (
        <DashboardErrorState
          compact
          title="Could not load today's sessions"
          message={sessionsErrorMessage}
          onRetry={() => void sessionsQuery.refetch()}
          isRetrying={sessionsQuery.isFetching}
        />
      ) : nextSession ? (
        <DashboardSessionBanner
          session={toDashboardHeroSession(nextSession, nowMs, timeZone, {
            primaryAction: {
              label: "Enter the office",
              href: VIRTUAL_OFFICE_HREF,
            },
          })}
        />
      ) : (
        <section
          aria-label="Your next session"
          className="rounded-2xl border border-border bg-card px-6 py-5 sm:px-8"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-heading-20 font-bold tracking-tight text-foreground">
                No upcoming sessions today
              </h2>

              <p className="body-sm-regular mt-1 text-muted-foreground">
                Your next scheduled session will appear here when one is
                available.
              </p>
            </div>

            <DashboardSectionLink href={SCHEDULES_HREF}>
              View schedule
            </DashboardSectionLink>
          </div>
        </section>
      )}

      <section
        aria-label="My attendance summary"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <DashboardStatCard stat={DEMO_ATTENDANCE_RATE_STAT} isDemo />
        <DashboardStatCard stat={DEMO_TIMES_LATE_STAT} isDemo />
        <DashboardStatCard stat={DEMO_CONNECTED_HOURS_STAT} isDemo />

        {sessionsQuery.isPending ? (
          <DashboardStatSkeleton />
        ) : sessionsErrorMessage ? (
          <DashboardErrorState
            compact
            title="Session summary unavailable"
            message={sessionsErrorMessage}
            onRetry={() => void sessionsQuery.refetch()}
            isRetrying={sessionsQuery.isFetching}
          />
        ) : (
          <DashboardStatCard
            stat={{
              id: "sessions-today",
              label: "Sessions today",
              value: String(ownSessions.length),
              detail:
                remainingSessions > 0
                  ? `${remainingSessions} remaining`
                  : "None remaining",
              tone: "default",
            }}
          />
        )}
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <DashboardSectionCard
          title="My schedule today"
          action={
            <DashboardSectionLink href={SCHEDULES_HREF}>
              Full schedule
            </DashboardSectionLink>
          }
        >
          {sessionsQuery.isPending ? (
            <DashboardListSkeleton rows={2} />
          ) : sessionsErrorMessage ? (
            <DashboardErrorState
              compact
              title="Could not load today's sessions"
              message={sessionsErrorMessage}
              onRetry={() => void sessionsQuery.refetch()}
              isRetrying={sessionsQuery.isFetching}
            />
          ) : ownSessions.length === 0 ? (
            <DashboardEmptyState message="No sessions are scheduled for you today." />
          ) : (
            <ul className="divide-y divide-border">
              {ownSessions.map((session, index) => {
                const item = toDashboardSessionItem(
                  session,
                  index,
                  nextSession?.id ?? null,
                  nowMs,
                  timeZone,
                );

                return (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex min-w-0 items-stretch gap-3.5">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "w-0.75 shrink-0 rounded-full",
                          item.accentClassName,
                        )}
                      />

                      <div className="min-w-0 py-0.5">
                        <p className="body-sm-medium text-foreground">
                          {item.title}
                        </p>

                        <p className="body-sm-regular mt-0.5 text-muted-foreground">
                          {item.schedule}
                        </p>
                      </div>
                    </div>

                    <DashboardStatusPill
                      label={item.statusLabel}
                      tone={item.statusTone}
                    />
                  </li>
                );
              })}
            </ul>
          )}
        </DashboardSectionCard>

        <DashboardSectionCard
          title={STUDENT_DASHBOARD_MOCK.mentorMessageTitle}
          isDemo
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={cn(
                "body-xs-medium flex size-9 shrink-0 items-center justify-center rounded-full text-white",
                STUDENT_DASHBOARD_MOCK.mentorMessage.avatarClassName,
              )}
            >
              {STUDENT_DASHBOARD_MOCK.mentorMessage.initials}
            </span>

            <div className="min-w-0">
              <p className="body-sm-medium text-foreground">
                {STUDENT_DASHBOARD_MOCK.mentorMessage.name}
              </p>

              <p className="body-xs-regular mt-0.5 text-muted-foreground">
                {STUDENT_DASHBOARD_MOCK.mentorMessage.timeLabel}
              </p>
            </div>
          </div>

          <p className="body-md-medium mt-4 text-foreground">
            {STUDENT_DASHBOARD_MOCK.mentorMessage.message}
          </p>
        </DashboardSectionCard>

        <DashboardSectionCard
          title={STUDENT_DASHBOARD_MOCK.recordingsTitle}
          action={
            <DashboardSectionLink href={STUDENT_DASHBOARD_MOCK.recordingsHref}>
              All recordings
            </DashboardSectionLink>
          }
        >
          {recordingsQuery.isPending ? (
            <DashboardListSkeleton rows={2} />
          ) : recordingsErrorMessage ? (
            <DashboardErrorState
              compact
              title="Recordings unavailable"
              message={recordingsErrorMessage}
              onRetry={() => void recordingsQuery.refetch()}
              isRetrying={recordingsQuery.isFetching}
            />
          ) : recordings.length === 0 ? (
            <DashboardEmptyState message="No recordings are available for you yet." />
          ) : (
            <ul className="divide-y divide-border">
              {recordings.map((recording) => {
                const title = getRecordingTitle(recording, timeZone);
                const driveUrl = getSafeExternalUrl(recording.drive_url);
                const actionClassName = cn(
                  "body-sm-medium inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card px-4 text-foreground/80 transition-colors hover:bg-muted hover:text-foreground",
                  FOCUS_RING_CLASSES,
                );

                return (
                  <li
                    key={recording.id}
                    className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300">
                        <Video
                          aria-hidden="true"
                          className="size-5"
                          strokeWidth={1.75}
                        />
                      </span>

                      <div className="min-w-0">
                        <p className="body-sm-medium truncate text-foreground">
                          {title}
                        </p>

                        <p className="body-xs-regular mt-0.5 text-muted-foreground">
                          {getRecordingDetail(recording)}
                        </p>
                      </div>
                    </div>

                    {driveUrl ? (
                      <a
                        href={driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Watch ${title}`}
                        className={actionClassName}
                      >
                        Watch
                      </a>
                    ) : (
                      <Link
                        href={STUDENT_DASHBOARD_MOCK.recordingsHref}
                        aria-label={`View ${title} in recordings`}
                        className={actionClassName}
                      >
                        Details
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </DashboardSectionCard>
      </div>

      <p className="text-center text-[11px] text-muted-foreground">
        Live sections load from the Cirvo API. Sections marked Demo data use
        static examples because their backend contracts are not finalized.
      </p>
    </div>
  );
}
