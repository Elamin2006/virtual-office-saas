"use client";

import { useState } from "react";

import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import {
  useOrganizationPresence,
  useScheduledSessions,
  useTeams,
} from "@/features/dashboard/hooks/use-dashboard-queries";
import {
  formatLongDate,
  getDashboardErrorMessage,
  getTimeOfDayGreetingInTimeZone,
} from "@/features/dashboard/lib/dashboard-formatters";
import { AttendanceByDate } from "@/features/overview/components/attendance-by-date";
import {
  OfficePresence,
  type OfficePresenceState,
} from "@/features/overview/components/office-presence";
import {
  OverviewHeader,
  type OverviewTeamOption,
} from "@/features/overview/components/overview-header";
import { OverviewStats } from "@/features/overview/components/overview-stats";
import { PunctualityChart } from "@/features/overview/components/punctuality-chart";
import { ReviewQueue } from "@/features/overview/components/review-queue";
import { TeamComparison } from "@/features/overview/components/team-comparison";
import {
  OVERVIEW_DATE,
  OVERVIEW_TEAMS,
  type AttendancePeriod,
} from "@/features/overview/data/overview-mock-data";
import { useProfileIdentity } from "@/features/profile/hooks/use-profile-identity";

const DEMO_TEAM_OPTIONS: OverviewTeamOption[] = OVERVIEW_TEAMS.filter(
  (team) => team !== "All teams",
).map((team) => ({ id: team, label: team }));

export function OverviewPage() {
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
  const [period, setPeriod] = useState<AttendancePeriod>("Today");
  const [selectedDate, setSelectedDate] = useState(OVERVIEW_DATE);

  const dashboard = useDashboardContext();
  const identity = useProfileIdentity();

  const isDemoSession = dashboard.isDemoSession;
  const liveOrganizationId = isDemoSession ? null : dashboard.organizationId;
  const timeZone = dashboard.timeZone;
  const todayDate = dashboard.todayDate;

  const presenceQuery = useOrganizationPresence(liveOrganizationId);
  const sessionsQuery = useScheduledSessions(liveOrganizationId, {
    from: todayDate,
    to: todayDate,
  });
  const teamsQuery = useTeams(liveOrganizationId);

  const liveTeams = teamsQuery.data?.items ?? [];
  const teamOptions: OverviewTeamOption[] = liveOrganizationId
    ? liveTeams.map((team) => ({ id: team.id, label: team.name }))
    : DEMO_TEAM_OPTIONS;

  const hasSelectedTeam =
    selectedTeamId !== null &&
    teamOptions.some((team) => team.id === selectedTeamId);
  const effectiveSelectedTeamId = hasSelectedTeam ? selectedTeamId : null;
  const selectedTeamLabel =
    effectiveSelectedTeamId === null
      ? "All teams"
      : (teamOptions.find((team) => team.id === effectiveSelectedTeamId)
          ?.label ?? "All teams");

  const todaySessions = sessionsQuery.data?.items ?? [];
  const expectedMembershipIds = new Set(
    todaySessions
      .filter((session) => session.state === "scheduled")
      .map((session) => session.membership.id),
  );
  const expectedToday = isDemoSession
    ? 14
    : liveOrganizationId && sessionsQuery.isSuccess
      ? expectedMembershipIds.size
      : null;

  const expectedSummary = isDemoSession
    ? "14 members expected today (demo)"
    : !liveOrganizationId
      ? "No active organization selected"
      : sessionsQuery.isPending
        ? "Loading expected members…"
        : sessionsQuery.isError
          ? "Expected members unavailable"
          : `${expectedToday ?? 0} member${expectedToday === 1 ? "" : "s"} expected today`;

  const greeting = `${getTimeOfDayGreetingInTimeZone(new Date(), timeZone)}${
    identity.firstName ? `, ${identity.firstName}` : ""
  }`;

  const presenceState: OfficePresenceState = isDemoSession
    ? "ready"
    : !liveOrganizationId
      ? "no-organization"
      : presenceQuery.isPending
        ? "loading"
        : presenceQuery.isError
          ? "error"
          : "ready";

  const presenceErrorMessage = presenceQuery.isError
    ? getDashboardErrorMessage(
        presenceQuery.error,
        "Live presence could not be loaded. Try again.",
      )
    : null;

  const teamsErrorMessage =
    liveOrganizationId && teamsQuery.isError
      ? getDashboardErrorMessage(
          teamsQuery.error,
          "Could not load teams.",
        )
      : null;

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-5 sm:space-y-6">
      <OverviewHeader
        greeting={greeting}
        dateLabel={formatLongDate(new Date(), timeZone)}
        expectedSummary={expectedSummary}
        teams={teamOptions}
        selectedTeamId={effectiveSelectedTeamId}
        onTeamChange={setSelectedTeamId}
        isTeamsLoading={Boolean(liveOrganizationId) && teamsQuery.isPending}
        teamsErrorMessage={teamsErrorMessage}
        onRetryTeams={
          liveOrganizationId ? () => void teamsQuery.refetch() : undefined
        }
        isRetryingTeams={teamsQuery.isFetching}
      />

      <OverviewStats
        connectedNow={presenceQuery.data?.length ?? null}
        connectedNowState={presenceState}
        connectedNowErrorMessage={presenceErrorMessage}
        onRetryConnectedNow={
          liveOrganizationId ? () => void presenceQuery.refetch() : undefined
        }
        isRetryingConnectedNow={presenceQuery.isFetching}
        expectedToday={expectedToday}
        isExpectedLoading={Boolean(liveOrganizationId) && sessionsQuery.isPending}
        isDemoSession={isDemoSession}
      />

      <AttendanceByDate
        period={period}
        onPeriodChange={setPeriod}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        selectedTeam={selectedTeamLabel}
      />

      <div className="grid gap-4 xl:grid-cols-[1.9fr_0.95fr]">
        <PunctualityChart />

        <ReviewQueue selectedTeam={selectedTeamLabel} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.9fr_0.95fr]">
        <OfficePresence
          selectedTeam={selectedTeamLabel}
          isDemoSession={isDemoSession}
          members={presenceQuery.data ?? []}
          state={presenceState}
          errorMessage={presenceErrorMessage}
          onRetry={
            liveOrganizationId ? () => void presenceQuery.refetch() : undefined
          }
          isRetrying={presenceQuery.isFetching}
        />

        <TeamComparison selectedTeam={selectedTeamLabel} />
      </div>

      <p className="text-center text-[11px] text-muted-foreground">
        {isDemoSession
          ? "Dashboard preview · All attendance figures, members and activity records are static demonstration data."
          : "Live sections load from the Cirvo API. Sections marked Demo data use static examples because their backend contracts are not finalized."}
      </p>
    </div>
  );
}
