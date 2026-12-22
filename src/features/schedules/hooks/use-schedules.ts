"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { getMembers, type MemberRecord } from "@/features/members/api/members-api";
import {
  createSchedule,
  createScheduleException,
  deleteSchedule,
  deleteScheduleException,
  getSchedule,
  getScheduleExceptions,
  getSchedules,
  getScheduledSession,
  getScheduledSessions,
  updateSchedule,
  type CreateScheduleExceptionPayload,
  type CreateSchedulePayload,
  type ScheduleExceptionRecord,
  type ScheduleExceptionsListResult,
  type ScheduleRecord,
  type SchedulesListResult,
  type ScheduledSessionRecord,
  type ScheduledSessionState,
  type ScheduledSessionsListResult,
  type UpdateSchedulePayload,
} from "@/features/schedules/api/schedules-api";

export interface UseSchedulesQuery {
  membershipId?: string | null;
  teamId?: string | null;
  search?: string;
  page?: number;
}

interface NormalizedSchedulesQuery {
  membershipId: string | null;
  teamId: string | null;
  search: string;
  page: number;
}

function normalizeSchedulesQuery(
  query: UseSchedulesQuery = {},
): NormalizedSchedulesQuery {
  return {
    membershipId: query.membershipId ?? null,
    teamId: query.teamId ?? null,
    search: query.search?.trim() ?? "",
    page:
      typeof query.page === "number" &&
      Number.isFinite(query.page) &&
      query.page >= 1
        ? Math.floor(query.page)
        : 1,
  };
}

export interface UseScheduleExceptionsQuery {
  from?: string | null;
  to?: string | null;
  membershipId?: string | null;
  page?: number;
}

interface NormalizedExceptionsQuery {
  from: string | null;
  to: string | null;
  membershipId: string | null;
  page: number;
}

function normalizeExceptionsQuery(
  query: UseScheduleExceptionsQuery = {},
): NormalizedExceptionsQuery {
  return {
    from: query.from && query.from.length > 0 ? query.from : null,
    to: query.to && query.to.length > 0 ? query.to : null,
    membershipId: query.membershipId ?? null,
    page:
      typeof query.page === "number" &&
      Number.isFinite(query.page) &&
      query.page >= 1
        ? Math.floor(query.page)
        : 1,
  };
}

export interface UseScheduledSessionsQuery {
  from: string;
  to: string;
  membershipId?: string | null;
  teamId?: string | null;
  state?: ScheduledSessionState | null;
  page?: number;
}

interface NormalizedScheduledSessionsQuery {
  from: string;
  to: string;
  membershipId: string | null;
  teamId: string | null;
  state: ScheduledSessionState | null;
  page: number;
}

function normalizeScheduledSessionsQuery(
  query: UseScheduledSessionsQuery,
): NormalizedScheduledSessionsQuery {
  return {
    from: query.from,
    to: query.to,
    membershipId: query.membershipId ?? null,
    teamId: query.teamId ?? null,
    state: query.state ?? null,
    page:
      typeof query.page === "number" &&
      Number.isFinite(query.page) &&
      query.page >= 1
        ? Math.floor(query.page)
        : 1,
  };
}

export const schedulesQueryKeys = {
  all: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "schedules"] as const,
  list: (
    organizationId: string | null,
    query: NormalizedSchedulesQuery,
  ) =>
    [
      "organizations",
      organizationId ?? "none",
      "schedules",
      "list",
      query.membershipId ?? "all",
      query.teamId ?? "all",
      query.search,
      query.page,
    ] as const,
  detail: (organizationId: string | null, scheduleId: string | null) =>
    [
      "organizations",
      organizationId ?? "none",
      "schedules",
      "detail",
      scheduleId ?? "none",
    ] as const,
  exceptionsAll: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "schedule-exceptions"] as const,
  exceptionsList: (
    organizationId: string | null,
    query: NormalizedExceptionsQuery,
  ) =>
    [
      "organizations",
      organizationId ?? "none",
      "schedule-exceptions",
      "list",
      query.from ?? "any",
      query.to ?? "any",
      query.membershipId ?? "all",
      query.page,
    ] as const,
  // Uses the shared `["organizations", orgId, "scheduled-sessions"]` prefix so
  // schedule and exception mutations also refresh dashboard session widgets.
  sessionsAll: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "scheduled-sessions"] as const,
  sessionsList: (
    organizationId: string | null,
    query: NormalizedScheduledSessionsQuery,
  ) =>
    [
      "organizations",
      organizationId ?? "none",
      "scheduled-sessions",
      "list",
      query.from,
      query.to,
      query.membershipId ?? "all",
      query.teamId ?? "all",
      query.state ?? "all",
      query.page,
    ] as const,
  sessionDetail: (organizationId: string | null, sessionId: string | null) =>
    [
      "organizations",
      organizationId ?? "none",
      "scheduled-sessions",
      "detail",
      sessionId ?? "none",
    ] as const,
  memberOptions: (organizationId: string | null) =>
    [
      "organizations",
      organizationId ?? "none",
      "members",
      "schedule-options",
    ] as const,
};

const SCHEDULES_QUERY_OPTIONS = {
  retry: false,
  staleTime: 30_000,
  refetchOnWindowFocus: false,
} as const;

function requireOrganizationId(organizationId: string | null): string {
  if (!organizationId) {
    throw new Error("Organization id is required.");
  }

  return organizationId;
}

function requireScheduleId(scheduleId: string | null): string {
  if (!scheduleId) {
    throw new Error("Schedule id is required.");
  }

  return scheduleId;
}

function requireExceptionId(exceptionId: string): string {
  if (!exceptionId) {
    throw new Error("Schedule exception id is required.");
  }

  return exceptionId;
}

function requireSessionId(sessionId: string | null): string {
  if (!sessionId) {
    throw new Error("Scheduled session id is required.");
  }

  return sessionId;
}

function useInvalidateSchedules(organizationId: string | null) {
  const queryClient = useQueryClient();

  return () => {
    if (!organizationId) {
      return;
    }

    void queryClient.invalidateQueries({
      queryKey: schedulesQueryKeys.all(organizationId),
    });
    void queryClient.invalidateQueries({
      queryKey: schedulesQueryKeys.sessionsAll(organizationId),
    });
  };
}

function useInvalidateExceptions(organizationId: string | null) {
  const queryClient = useQueryClient();

  return () => {
    if (!organizationId) {
      return;
    }

    void queryClient.invalidateQueries({
      queryKey: schedulesQueryKeys.exceptionsAll(organizationId),
    });
    void queryClient.invalidateQueries({
      queryKey: schedulesQueryKeys.sessionsAll(organizationId),
    });
  };
}

export function useSchedules(
  organizationId: string | null,
  query: UseSchedulesQuery = {},
) {
  const normalized = normalizeSchedulesQuery(query);

  return useQuery<SchedulesListResult>({
    queryKey: schedulesQueryKeys.list(organizationId, normalized),
    queryFn: () =>
      getSchedules(requireOrganizationId(organizationId), {
        membershipId: normalized.membershipId,
        teamId: normalized.teamId,
        search: normalized.search,
        page: normalized.page,
      }),
    enabled: Boolean(organizationId),
    ...SCHEDULES_QUERY_OPTIONS,
    placeholderData: keepPreviousData,
  });
}

export function useSchedule(
  organizationId: string | null,
  scheduleId: string | null,
) {
  return useQuery<ScheduleRecord>({
    queryKey: schedulesQueryKeys.detail(organizationId, scheduleId),
    queryFn: () =>
      getSchedule(
        requireOrganizationId(organizationId),
        requireScheduleId(scheduleId),
      ),
    enabled: Boolean(organizationId && scheduleId),
    ...SCHEDULES_QUERY_OPTIONS,
  });
}

export function useCreateSchedule(organizationId: string | null) {
  const invalidate = useInvalidateSchedules(organizationId);

  return useMutation<ScheduleRecord, Error, CreateSchedulePayload>({
    mutationFn: (payload) =>
      createSchedule(requireOrganizationId(organizationId), payload),
    onSuccess: () => {
      invalidate();
    },
  });
}

export function useUpdateSchedule(organizationId: string | null) {
  const invalidate = useInvalidateSchedules(organizationId);

  return useMutation<ScheduleRecord, Error, UpdateSchedulePayload>({
    mutationFn: (payload) =>
      updateSchedule(requireOrganizationId(organizationId), payload),
    onSuccess: () => {
      invalidate();
    },
  });
}

export function useDeleteSchedule(organizationId: string | null) {
  const queryClient = useQueryClient();
  const invalidate = useInvalidateSchedules(organizationId);

  return useMutation<void, Error, string>({
    mutationFn: (scheduleId) =>
      deleteSchedule(
        requireOrganizationId(organizationId),
        requireScheduleId(scheduleId),
      ),
    onSuccess: (_data, scheduleId) => {
      if (organizationId) {
        queryClient.removeQueries({
          queryKey: schedulesQueryKeys.detail(organizationId, scheduleId),
        });
      }

      invalidate();
    },
  });
}

export function useScheduleExceptions(
  organizationId: string | null,
  query: UseScheduleExceptionsQuery = {},
) {
  const normalized = normalizeExceptionsQuery(query);

  return useQuery<ScheduleExceptionsListResult>({
    queryKey: schedulesQueryKeys.exceptionsList(organizationId, normalized),
    queryFn: () =>
      getScheduleExceptions(requireOrganizationId(organizationId), {
        from: normalized.from,
        to: normalized.to,
        membershipId: normalized.membershipId,
        page: normalized.page,
      }),
    enabled: Boolean(organizationId),
    ...SCHEDULES_QUERY_OPTIONS,
    placeholderData: keepPreviousData,
  });
}

export function useCreateScheduleException(organizationId: string | null) {
  const invalidate = useInvalidateExceptions(organizationId);

  return useMutation<
    ScheduleExceptionRecord,
    Error,
    CreateScheduleExceptionPayload
  >({
    mutationFn: (payload) =>
      createScheduleException(requireOrganizationId(organizationId), payload),
    onSuccess: () => {
      invalidate();
    },
  });
}

export function useDeleteScheduleException(organizationId: string | null) {
  const invalidate = useInvalidateExceptions(organizationId);

  return useMutation<void, Error, string>({
    mutationFn: (exceptionId) =>
      deleteScheduleException(
        requireOrganizationId(organizationId),
        requireExceptionId(exceptionId),
      ),
    onSuccess: () => {
      invalidate();
    },
  });
}

export function useScheduledSessions(
  organizationId: string | null,
  query: UseScheduledSessionsQuery,
) {
  const normalized = normalizeScheduledSessionsQuery(query);
  const hasRange = normalized.from.length > 0 && normalized.to.length > 0;

  return useQuery<ScheduledSessionsListResult>({
    queryKey: schedulesQueryKeys.sessionsList(organizationId, normalized),
    queryFn: () =>
      getScheduledSessions(requireOrganizationId(organizationId), {
        from: normalized.from,
        to: normalized.to,
        membershipId: normalized.membershipId,
        teamId: normalized.teamId,
        state: normalized.state,
        page: normalized.page,
      }),
    enabled: Boolean(organizationId) && hasRange,
    ...SCHEDULES_QUERY_OPTIONS,
    placeholderData: keepPreviousData,
  });
}

export function useScheduledSession(
  organizationId: string | null,
  sessionId: string | null,
) {
  return useQuery<ScheduledSessionRecord>({
    queryKey: schedulesQueryKeys.sessionDetail(organizationId, sessionId),
    queryFn: () =>
      getScheduledSession(
        requireOrganizationId(organizationId),
        requireSessionId(sessionId),
      ),
    enabled: Boolean(organizationId && sessionId),
    ...SCHEDULES_QUERY_OPTIONS,
  });
}

/**
 * Loads every member page for schedule pickers. The documented members list is
 * paginated and no dedicated schedule-target options endpoint is documented.
 */
export function useScheduleMemberOptions(
  organizationId: string | null,
  enabled: boolean,
) {
  return useQuery<MemberRecord[]>({
    queryKey: schedulesQueryKeys.memberOptions(organizationId),
    queryFn: async () => {
      const organization = requireOrganizationId(organizationId);
      const first = await getMembers(organization, { page: 1 });
      const byId = new Map<string, MemberRecord>();

      for (const member of first.items) {
        byId.set(member.id, member);
      }

      for (let page = 2; page <= first.meta.lastPage; page += 1) {
        const next = await getMembers(organization, { page });

        for (const member of next.items) {
          byId.set(member.id, member);
        }

        if (next.items.length === 0) {
          break;
        }
      }

      return Array.from(byId.values());
    },
    enabled: Boolean(organizationId) && enabled,
    ...SCHEDULES_QUERY_OPTIONS,
  });
}
