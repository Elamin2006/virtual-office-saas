"use client";

import { useQueryClient } from "@tanstack/react-query";
import { RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

import { SchedulePageHeader } from "@/components/shared/schedule-page-header";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import { useTeams } from "@/features/dashboard/hooks/use-dashboard-queries";
import { getMemberName } from "@/features/members/lib/member-display";
import {
  isScheduledSessionState,
  type ScheduledSessionState,
} from "@/features/schedules/api/schedules-api";
import { ScheduledSessionDetailDialog } from "@/features/schedules/components/scheduled-session-detail-dialog";
import { ScheduledSessionList } from "@/features/schedules/components/scheduled-session-list";
import { ScheduledSessionsPanelSkeleton } from "@/features/schedules/components/scheduled-sessions-panel-skeleton";
import { SchedulesErrorState } from "@/features/schedules/components/schedules-error-state";
import { SchedulesPagination } from "@/features/schedules/components/schedules-pagination";
import {
  useScheduleMemberOptions,
  useScheduledSessions,
} from "@/features/schedules/hooks/use-schedules";
import {
  SCHEDULED_SESSION_STATE_META,
  formatScheduleTimeZoneLabel,
  getScheduledSessionsRange,
  getSessionsLoadErrorMessage,
  parseDateStringParts,
} from "@/features/schedules/lib/schedule-display";
import { SessionsRangeToggle } from "@/features/sessions/components/sessions-range-toggle";
import type { SessionsRangeValue } from "@/features/sessions/data/sessions-mock";
import { isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const ALL_VALUE = "__all__";
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const LIVE_RANGE_DESCRIPTIONS: Record<SessionsRangeValue, string> = {
  "this-week": "Sessions scheduled for the current week.",
  "next-week": "Sessions scheduled for next week.",
  past: "Sessions scheduled in the 30 days before the current week.",
};

interface SessionsScopeFiltersProps {
  organizationId: string;
  membershipId: string | null;
  teamId: string | null;
  onMembershipChange: (value: string | null) => void;
  onTeamChange: (value: string | null) => void;
}

function SessionsScopeFilters({
  organizationId,
  membershipId,
  teamId,
  onMembershipChange,
  onTeamChange,
}: SessionsScopeFiltersProps) {
  const membersQuery = useScheduleMemberOptions(organizationId, true);
  const teamsQuery = useTeams(organizationId);
  const members = membersQuery.data ?? [];
  const teams = teamsQuery.data?.items ?? [];
  const selectedMember =
    members.find((member) => member.id === membershipId) ?? null;
  const selectedTeam = teams.find((team) => team.id === teamId) ?? null;

  return (
    <>
      <Select
        value={membershipId ?? ALL_VALUE}
        disabled={membersQuery.isPending}
        onValueChange={(value) => {
          if (typeof value !== "string") {
            return;
          }

          if (value === ALL_VALUE) {
            onMembershipChange(null);
            return;
          }

          if (members.some((member) => member.id === value)) {
            onMembershipChange(value);
          }
        }}
      >
        <SelectTrigger
          aria-label="Member filter"
          aria-busy={membersQuery.isPending}
          className="body-sm-regular h-10! w-auto gap-2 rounded-lg border-input bg-card px-3 text-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>
            {membersQuery.isPending
              ? "Loading members…"
              : selectedMember
                ? getMemberName(selectedMember)
                : "All members"}
          </span>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value={ALL_VALUE}>All members</SelectItem>
          {members.map((member) => (
            <SelectItem key={member.id} value={member.id}>
              {getMemberName(member)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={teamId ?? ALL_VALUE}
        disabled={teamsQuery.isPending}
        onValueChange={(value) => {
          if (typeof value !== "string") {
            return;
          }

          if (value === ALL_VALUE) {
            onTeamChange(null);
            return;
          }

          if (teams.some((team) => team.id === value)) {
            onTeamChange(value);
          }
        }}
      >
        <SelectTrigger
          aria-label="Team filter"
          aria-busy={teamsQuery.isPending}
          className="body-sm-regular h-10! w-auto gap-2 rounded-lg border-input bg-card px-3 text-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>
            {teamsQuery.isPending
              ? "Loading teams…"
              : selectedTeam
                ? selectedTeam.name
                : "All teams"}
          </span>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value={ALL_VALUE}>All teams</SelectItem>
          {teams.map((team) => (
            <SelectItem key={team.id} value={team.id}>
              {team.name.trim().length > 0 ? team.name.trim() : "Untitled team"}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {membersQuery.isError || teamsQuery.isError ? (
        <p role="status" className="body-xs-regular basis-full text-muted-foreground">
          {membersQuery.isError && teamsQuery.isError
            ? "Members and teams could not be loaded. You can still filter by session state."
            : membersQuery.isError
              ? "Members could not be loaded. You can still filter by session state."
              : "Teams could not be loaded. You can still filter by session state."}
        </p>
      ) : null}
    </>
  );
}

function isValidDateInput(value: string): boolean {
  return DATE_PATTERN.test(value) && parseDateStringParts(value) !== null;
}

interface LiveSessionsPageProps {
  organizationId: string;
  organizationName: string;
  timeZone: string | null;
  todayDate: string;
  canFilterMembers: boolean;
}

export function LiveSessionsPage({
  organizationId,
  organizationName,
  timeZone,
  todayDate,
  canFilterMembers,
}: LiveSessionsPageProps) {
  const queryClient = useQueryClient();

  const [range, setRange] = useState<SessionsRangeValue>("this-week");
  const [page, setPage] = useState(1);
  const [stateFilter, setStateFilter] =
    useState<ScheduledSessionState | null>(null);
  const [membershipId, setMembershipId] = useState<string | null>(null);
  const [teamId, setTeamId] = useState<string | null>(null);
  const [customFrom, setCustomFrom] = useState<string | null>(null);
  const [customTo, setCustomTo] = useState<string | null>(null);
  const [detailsSessionId, setDetailsSessionId] = useState<string | null>(null);

  const computedRange = getScheduledSessionsRange(todayDate, range);

  const fromValue = customFrom ?? computedRange.from;
  const toValue = customTo ?? computedRange.to;

  const hasBothDates = fromValue.length > 0 && toValue.length > 0;
  const datesAreValid =
    hasBothDates &&
    isValidDateInput(fromValue) &&
    isValidDateInput(toValue) &&
    fromValue <= toValue;
  const rangeError = !hasBothDates
    ? "Choose both a from date and a to date."
    : !isValidDateInput(fromValue) || !isValidDateInput(toValue)
      ? "Enter valid from and to dates."
      : fromValue > toValue
        ? "The from date must be on or before the to date."
        : null;

  const effectiveFrom = datesAreValid ? fromValue : "";
  const effectiveTo = datesAreValid ? toValue : "";

  const sessionsQuery = useScheduledSessions(organizationId, {
    from: effectiveFrom,
    to: effectiveTo,
    membershipId,
    teamId,
    state: stateFilter,
    page,
  });

  const unauthorizedError = [
    sessionsQuery.error,
  ].find((error) => isApiError(error) && error.status === 401);

  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  const items = sessionsQuery.data?.items ?? [];
  const meta = sessionsQuery.data?.meta ?? null;
  const timeZoneLabel = formatScheduleTimeZoneLabel(null, timeZone);
  const hasActiveFilters =
    stateFilter !== null ||
    membershipId !== null ||
    teamId !== null ||
    customFrom !== null ||
    customTo !== null;

  function clearDates() {
    setCustomFrom(null);
    setCustomTo(null);
  }

  function handleRangeChange(nextRange: SessionsRangeValue) {
    setRange(nextRange);
    clearDates();
    setPage(1);
  }

  function handleStateChange(value: ScheduledSessionState | null) {
    setStateFilter(value);
    setPage(1);
  }

  function handleMembershipChange(value: string | null) {
    setMembershipId(value);
    setPage(1);
  }

  function handleTeamChange(value: string | null) {
    setTeamId(value);
    setPage(1);
  }

  function handleResetFilters() {
    setStateFilter(null);
    setMembershipId(null);
    setTeamId(null);
    clearDates();
    setPage(1);
  }

  const title = canFilterMembers ? "Sessions" : "My sessions";
  const description = `${canFilterMembers ? LIVE_RANGE_DESCRIPTIONS[range] : `${LIVE_RANGE_DESCRIPTIONS[range].replace("Sessions", "Your sessions")}`} Dates are evaluated in ${timeZoneLabel}.`;

  return (
    <div className="flex w-full flex-col gap-5">
      <SchedulePageHeader
        title={title}
        description={description}
        actions={
          <SessionsRangeToggle value={range} onChange={handleRangeChange} />
        }
      />

      <p
        role="note"
        className="body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
      >
        Scheduled sessions for {organizationName} come from schedules and
        exceptions. Joining sessions, live media, and attendance outcomes are
        handled outside the Scheduling API.
      </p>

      <div className="flex flex-wrap items-end gap-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <label
            htmlFor="sessions-from-date"
            className="body-xs-regular text-muted-foreground"
          >
            From
          </label>
          <Input
            id="sessions-from-date"
            type="date"
            value={fromValue}
            aria-invalid={Boolean(rangeError)}
            onChange={(event) => {
              setCustomFrom(event.target.value);
              setPage(1);
            }}
            className="h-10! w-auto rounded-lg border-input bg-card text-sm"
          />
        </div>

        <div className="flex min-w-0 items-center gap-2">
          <label
            htmlFor="sessions-to-date"
            className="body-xs-regular text-muted-foreground"
          >
            To
          </label>
          <Input
            id="sessions-to-date"
            type="date"
            value={toValue}
            aria-invalid={Boolean(rangeError)}
            onChange={(event) => {
              setCustomTo(event.target.value);
              setPage(1);
            }}
            className="h-10! w-auto rounded-lg border-input bg-card text-sm"
          />
        </div>

        <Select
          value={stateFilter ?? ALL_VALUE}
          onValueChange={(value) => {
            if (typeof value !== "string") {
              return;
            }

            if (value === ALL_VALUE) {
              handleStateChange(null);
              return;
            }

            if (isScheduledSessionState(value)) {
              handleStateChange(value);
            }
          }}
        >
          <SelectTrigger
            aria-label="Session state filter"
            className="body-sm-regular h-10! w-auto gap-2 rounded-lg border-input bg-card px-3 text-foreground disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>
              {stateFilter
                ? SCHEDULED_SESSION_STATE_META[stateFilter].label
                : "All states"}
            </span>
          </SelectTrigger>

          <SelectContent>
            <SelectItem value={ALL_VALUE}>All states</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="excused">Excused</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>

        {canFilterMembers ? (
          <SessionsScopeFilters
            organizationId={organizationId}
            membershipId={membershipId}
            teamId={teamId}
            onMembershipChange={handleMembershipChange}
            onTeamChange={handleTeamChange}
          />
        ) : null}

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={handleResetFilters}
            className={cn(
              "body-sm-regular inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-transparent px-3.5 whitespace-nowrap text-foreground transition-colors hover:bg-muted",
              FOCUS_RING_CLASSES,
            )}
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Reset filters
          </button>
        ) : null}

        {sessionsQuery.isFetching ? (
          <span role="status" className="body-xs-regular text-muted-foreground">
            Updating…
          </span>
        ) : null}
      </div>

      {rangeError ? (
        <p role="status" className="body-xs-regular text-muted-foreground">
          {rangeError}
        </p>
      ) : null}

      {!datesAreValid ? null : sessionsQuery.isPending ? (
        <ScheduledSessionsPanelSkeleton />
      ) : sessionsQuery.isError && !sessionsQuery.data ? (
        (() => {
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
                    : "Unable to load scheduled sessions"
              }
              message={getSessionsLoadErrorMessage(error)}
              isUnauthorized={isUnauthorized}
              onRetry={() => void sessionsQuery.refetch()}
              isRetrying={sessionsQuery.isFetching}
            />
          );
        })()
      ) : (
        <>
          {sessionsQuery.isError && sessionsQuery.data ? (
            <DashboardErrorState
              compact
              title="Unable to refresh scheduled sessions"
              message={getSessionsLoadErrorMessage(sessionsQuery.error)}
              onRetry={() => void sessionsQuery.refetch()}
              isRetrying={sessionsQuery.isFetching}
            />
          ) : null}

          <ScheduledSessionList
            sessions={items}
            fallbackTimeZone={timeZone}
            ariaLabel={`${title} for ${fromValue} to ${toValue}`}
            emptyTitle="No scheduled sessions"
            emptyMessage={
              hasActiveFilters
                ? "No sessions match the current range and filters. Adjust the dates or reset filters."
                : "Sessions generated from schedules will appear here for the selected date range."
            }
            onOpenDetails={(session) => setDetailsSessionId(session.id)}
            footer={
              meta ? (
                <SchedulesPagination
                  meta={meta}
                  itemCount={items.length}
                  singular="session"
                  plural="sessions"
                  isFetching={sessionsQuery.isFetching}
                  onPageChange={setPage}
                />
              ) : null
            }
          />
        </>
      )}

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
