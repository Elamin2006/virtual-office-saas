"use client";

import { cn } from "@/lib/utils";
import { PATHS } from "@/lib/paths";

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
  useOrganizationPresence,
  useRecordings,
  useScheduledSessions,
} from "@/features/dashboard/hooks/use-dashboard-queries";
import {
  getDashboardErrorMessage,
  getTimeOfDayGreetingInTimeZone,
} from "@/features/dashboard/lib/dashboard-formatters";
import {
  getNextScheduledSession,
  getOwnExpectedSessions,
} from "@/features/dashboard/lib/dashboard-sessions";
import { DashboardHomeHeader } from "@/features/dashboard-home/components/dashboard-home-header";
import { DashboardSectionCard } from "@/features/dashboard-home/components/dashboard-section-card";
import { DashboardSectionLink } from "@/features/dashboard-home/components/dashboard-section-link";
import { DashboardSessionBanner } from "@/features/dashboard-home/components/dashboard-session-banner";
import { DashboardStatCard } from "@/features/dashboard-home/components/dashboard-stat-card";
import { DashboardStatusPill } from "@/features/dashboard-home/components/dashboard-status-pill";
import { MENTOR_DASHBOARD_MOCK } from "@/features/dashboard-home/data/dashboard-home-mock";
import {
  toDashboardHeroSession,
  toDashboardSessionItem,
} from "@/features/dashboard-home/lib/session-display";
import { useProfileIdentity } from "@/features/profile/hooks/use-profile-identity";

const VIRTUAL_OFFICE_HREF = `${PATHS.dashboard}/virtual-office`;
const STUDENT_ATTENDANCE_HREF = `${PATHS.dashboard}/student-attendance`;
const SCHEDULES_HREF = `${PATHS.dashboard}/schedules`;

const DEMO_LATE_STAT =
  MENTOR_DASHBOARD_MOCK.stats.find((stat) => stat.id === "late-today") ??
  MENTOR_DASHBOARD_MOCK.stats[1];

const DEMO_ATTENDANCE_STAT =
  MENTOR_DASHBOARD_MOCK.stats.find(
    (stat) => stat.id === "attendance-this-month",
  ) ?? MENTOR_DASHBOARD_MOCK.stats[2];

export function MentorDashboard() {
  const dashboard = useDashboardContext();
  const identity = useProfileIdentity();
  const isDemoSession = dashboard.isDemoSession;
  const liveOrganizationId = isDemoSession ? null : dashboard.organizationId;
  const activeMembershipId = isDemoSession
    ? null
    : dashboard.activeMembershipId;
  const timeZone = dashboard.timeZone;
  const todayDate = dashboard.todayDate;

  const presenceQuery = useOrganizationPresence(liveOrganizationId);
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
    const data = MENTOR_DASHBOARD_MOCK;

    return (
      <div className="mx-auto w-full max-w-[1600px] space-y-6">
        <DashboardHomeHeader greeting={data.greeting} subtitle={data.subtitle} />

        <DashboardSessionBanner session={data.nextSession} />

        <section
          aria-label="Today's summary"
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {data.stats.map((stat) => (
            <DashboardStatCard key={stat.id} stat={stat} isDemo />
          ))}
        </section>

        <div className="grid items-start gap-4 lg:grid-cols-2">
          <DashboardSectionCard title={data.todaySessionsTitle} isDemo>
            <ul className="divide-y divide-border">
              {data.todaySessions.map((session) => (
                <li
                  key={session.id}
                  className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-stretch gap-3.5">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "w-0.75 shrink-0 rounded-full",
                        session.accentClassName,
                      )}
                    />

                    <div className="min-w-0 py-0.5">
                      <p className="body-sm-medium text-foreground">
                        {session.title}
                      </p>

                      <p className="body-sm-regular mt-0.5 text-muted-foreground">
                        {session.schedule}
                      </p>
                    </div>
                  </div>

                  <DashboardStatusPill
                    label={session.statusLabel}
                    tone={session.statusTone}
                  />
                </li>
              ))}
            </ul>
          </DashboardSectionCard>

          <DashboardSectionCard
            title={data.followUpTitle}
            isDemo
            action={
              <DashboardSectionLink href={data.followUpHref}>
                View all
              </DashboardSectionLink>
            }
          >
            <ul className="divide-y divide-border">
              {data.followUpStudents.map((student) => (
                <li
                  key={student.id}
                  className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "body-xs-medium flex size-9 shrink-0 items-center justify-center rounded-full text-white",
                        student.avatarClassName,
                      )}
                    >
                      {student.initials}
                    </span>

                    <div className="min-w-0">
                      <p className="body-sm-medium text-foreground">
                        {student.name}
                      </p>

                      <p className="body-sm-regular mt-0.5 text-muted-foreground">
                        {student.note}
                      </p>
                    </div>
                  </div>

                  <DashboardStatusPill
                    label={student.statusLabel}
                    tone={student.statusTone}
                  />
                </li>
              ))}
            </ul>
          </DashboardSectionCard>
        </div>

        <p className="text-center text-[11px] text-muted-foreground">
          Dashboard preview · Sessions, attendance, and recording figures are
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

        <DashboardSectionCard title="Today's sessions">
          <DashboardEmptyState message="Select an active organization to load your schedule and students." />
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
  const mentorshipStudents = mentorshipQuery.data?.students ?? [];
  const mentorshipStudentIds = new Set(
    mentorshipStudents.map((student) => student.id),
  );
  const studentCount = mentorshipQuery.isSuccess
    ? mentorshipStudents.length
    : null;
  const studentCountLabel =
    studentCount !== null
      ? `${studentCount} student${studentCount === 1 ? "" : "s"}`
      : null;

  const todaySessionsCount = sessionsQuery.isSuccess
    ? ownSessions.length
    : null;

  let subtitle: string;

  if (sessionsQuery.isError && mentorshipQuery.isError) {
    subtitle = "Some of your schedule and student data could not be loaded.";
  } else if (todaySessionsCount !== null && studentCountLabel !== null) {
    subtitle = `You have ${todaySessionsCount} session${todaySessionsCount === 1 ? "" : "s"} today and ${studentCountLabel} in the mentorship directory.`;
  } else if (todaySessionsCount !== null) {
    subtitle = `You have ${todaySessionsCount} session${todaySessionsCount === 1 ? "" : "s"} today.`;
  } else if (studentCountLabel !== null) {
    subtitle = `${studentCountLabel} in the mentorship directory.`;
  } else {
    subtitle = "Loading your schedule and students…";
  }

  const presenceEntries = presenceQuery.data ?? [];
  const isStudentPresenceAvailable = mentorshipQuery.isSuccess;
  const connectedStudentsCount = isStudentPresenceAvailable
    ? presenceEntries.filter((entry) =>
        mentorshipStudentIds.has(entry.membership.id),
      ).length
    : presenceEntries.length;
  const recordings = recordingsQuery.data?.items ?? [];
  const recordingsTotal = recordings.length;
  const uploadedRecordings = recordings.filter(
    (recording) => recording.upload_status === "uploaded",
  ).length;
  const notUploadedRecordings = recordingsTotal - uploadedRecordings;
  const recordingsDetail =
    recordingsTotal === 0
      ? "No recordings yet"
      : notUploadedRecordings > 0
        ? `${uploadedRecordings} uploaded · ${notUploadedRecordings} not uploaded`
        : "All uploaded";

  const sessionsErrorMessage = sessionsQuery.isError
    ? getDashboardErrorMessage(
        sessionsQuery.error,
        "Today's sessions could not be loaded. Try again.",
      )
    : null;
  const presenceErrorMessage = presenceQuery.isError
    ? getDashboardErrorMessage(
        presenceQuery.error,
        "Connected students could not be loaded. Try again.",
      )
    : null;
  const recordingsErrorMessage = recordingsQuery.isError
    ? getDashboardErrorMessage(
        recordingsQuery.error,
        "Recordings could not be loaded. Try again.",
      )
    : null;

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
              label: "Join session",
              href: VIRTUAL_OFFICE_HREF,
            },
            secondaryAction: {
              label: "view students",
              href: STUDENT_ATTENDANCE_HREF,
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
        aria-label="Today's summary"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {presenceQuery.isPending ? (
          <DashboardStatSkeleton />
        ) : presenceErrorMessage ? (
          <DashboardErrorState
            compact
            title="Connected students unavailable"
            message={presenceErrorMessage}
            onRetry={() => void presenceQuery.refetch()}
            isRetrying={presenceQuery.isFetching}
          />
        ) : (
          <DashboardStatCard
            stat={{
              id: "students-connected-now",
              label: isStudentPresenceAvailable
                ? "Students connected now"
                : "Members connected now",
              value: String(connectedStudentsCount),
              detail:
                studentCountLabel !== null
                  ? `of ${studentCountLabel}`
                  : isStudentPresenceAvailable
                    ? "Connected to the office right now"
                    : "Student directory unavailable",
              tone: "success",
            }}
          />
        )}

        <DashboardStatCard stat={DEMO_LATE_STAT} isDemo />
        <DashboardStatCard stat={DEMO_ATTENDANCE_STAT} isDemo />

        {recordingsQuery.isPending ? (
          <DashboardStatSkeleton />
        ) : recordingsErrorMessage ? (
          <DashboardErrorState
            compact
            title="Recordings unavailable"
            message={recordingsErrorMessage}
            onRetry={() => void recordingsQuery.refetch()}
            isRetrying={recordingsQuery.isFetching}
          />
        ) : (
          <DashboardStatCard
            stat={{
              id: "recordings",
              label: "Recordings",
              value: String(recordingsTotal),
              detail: recordingsDetail,
              tone: "default",
            }}
          />
        )}
      </section>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <DashboardSectionCard title="Today's sessions">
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
                    className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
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
          title={MENTOR_DASHBOARD_MOCK.followUpTitle}
          isDemo
          action={
            <DashboardSectionLink href={MENTOR_DASHBOARD_MOCK.followUpHref}>
              View all
            </DashboardSectionLink>
          }
        >
          <ul className="divide-y divide-border">
            {MENTOR_DASHBOARD_MOCK.followUpStudents.map((student) => (
              <li
                key={student.id}
                className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "body-xs-medium flex size-9 shrink-0 items-center justify-center rounded-full text-white",
                      student.avatarClassName,
                    )}
                  >
                    {student.initials}
                  </span>

                  <div className="min-w-0">
                    <p className="body-sm-medium text-foreground">
                      {student.name}
                    </p>

                    <p className="body-sm-regular mt-0.5 text-muted-foreground">
                      {student.note}
                    </p>
                  </div>
                </div>

                <DashboardStatusPill
                  label={student.statusLabel}
                  tone={student.statusTone}
                />
              </li>
            ))}
          </ul>
        </DashboardSectionCard>
      </div>

      <p className="text-center text-[11px] text-muted-foreground">
        Live sections load from the Cirvo API. Sections marked Demo data use
        static examples because their backend contracts are not finalized.
      </p>
    </div>
  );
}
