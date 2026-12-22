"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getConversations,
  getMentorship,
  getOrganizationNotifications,
  getOrganizationPresence,
  getRecordings,
  getScheduledSessions,
  getTeams,
  markNotificationsRead,
  type DashboardConversation,
  type DashboardListResult,
  type DashboardMentorship,
  type DashboardNotificationsResult,
  type DashboardPresenceEntry,
  type DashboardRecording,
  type DashboardScheduledSession,
  type DashboardTeam,
} from "@/features/dashboard/api/dashboard-api";

export const dashboardQueryKeys = {
  presence: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "presence"] as const,
  notifications: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "notifications"] as const,
  scheduledSessions: (
    organizationId: string | null,
    query: {
      from: string;
      to: string;
      teamId: string | null;
      membershipId: string | null;
    } | null,
  ) =>
    [
      "organizations",
      organizationId ?? "none",
      "scheduled-sessions",
      query?.from ?? "none",
      query?.to ?? "none",
      query?.teamId ?? "all",
      query?.membershipId ?? "all",
    ] as const,
  mentorship: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "mentorship"] as const,
  recordings: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "recordings"] as const,
  conversations: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "conversations"] as const,
  teams: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "teams"] as const,
};

const DASHBOARD_QUERY_OPTIONS = {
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

export function useOrganizationPresence(
  organizationId: string | null,
  enabled = true,
) {
  return useQuery<DashboardPresenceEntry[]>({
    queryKey: dashboardQueryKeys.presence(organizationId),
    queryFn: () => getOrganizationPresence(requireOrganizationId(organizationId)),
    enabled: Boolean(organizationId) && enabled,
    ...DASHBOARD_QUERY_OPTIONS,
    staleTime: 15_000,
  });
}

export function useOrganizationNotifications(organizationId: string | null) {
  return useQuery<DashboardNotificationsResult>({
    queryKey: dashboardQueryKeys.notifications(organizationId),
    queryFn: () =>
      getOrganizationNotifications(requireOrganizationId(organizationId)),
    enabled: Boolean(organizationId),
    ...DASHBOARD_QUERY_OPTIONS,
  });
}

export interface MarkNotificationsReadVariables {
  ids?: ReadonlyArray<string | number>;
}

export function useMarkNotificationsRead(organizationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation<
    number,
    Error,
    MarkNotificationsReadVariables | undefined
  >({
    mutationFn: (variables) =>
      markNotificationsRead(
        requireOrganizationId(organizationId),
        variables?.ids,
      ),
    onSuccess: (unread, variables) => {
      if (!organizationId) {
        return;
      }

      const targetIds =
        variables?.ids && variables.ids.length > 0
          ? new Set(variables.ids.map((id) => String(id)))
          : null;
      const readAt = new Date().toISOString();

      queryClient.setQueryData<DashboardNotificationsResult>(
        dashboardQueryKeys.notifications(organizationId),
        (current) =>
          current
            ? {
                unread,
                items: current.items.map((notification) =>
                  targetIds && !targetIds.has(String(notification.id))
                    ? notification
                    : {
                        ...notification,
                        read_at: notification.read_at ?? readAt,
                      },
                ),
              }
            : current,
      );

      void queryClient.invalidateQueries({
        queryKey: dashboardQueryKeys.notifications(organizationId),
        exact: true,
      });
    },
  });
}

interface UseScheduledSessionsOptions {
  from: string;
  to: string;
  teamId?: string | null;
  membershipId?: string | null;
}

export function useScheduledSessions(
  organizationId: string | null,
  options: UseScheduledSessionsOptions,
) {
  const teamId = options.teamId ?? null;
  const membershipId = options.membershipId ?? null;
  const hasRange = options.from.length > 0 && options.to.length > 0;
  const enabled = Boolean(organizationId && hasRange);
  const query = enabled
    ? { from: options.from, to: options.to, teamId, membershipId }
    : null;

  return useQuery<DashboardListResult<DashboardScheduledSession>>({
    queryKey: dashboardQueryKeys.scheduledSessions(organizationId, query),
    queryFn: () =>
      getScheduledSessions(requireOrganizationId(organizationId), {
        from: options.from,
        to: options.to,
        teamId,
        membershipId,
      }),
    enabled,
    ...DASHBOARD_QUERY_OPTIONS,
  });
}

export function useMentorship(organizationId: string | null) {
  return useQuery<DashboardMentorship>({
    queryKey: dashboardQueryKeys.mentorship(organizationId),
    queryFn: () => getMentorship(requireOrganizationId(organizationId)),
    enabled: Boolean(organizationId),
    ...DASHBOARD_QUERY_OPTIONS,
  });
}

export function useRecordings(organizationId: string | null) {
  return useQuery<DashboardListResult<DashboardRecording>>({
    queryKey: dashboardQueryKeys.recordings(organizationId),
    queryFn: () => getRecordings(requireOrganizationId(organizationId)),
    enabled: Boolean(organizationId),
    ...DASHBOARD_QUERY_OPTIONS,
  });
}

export function useOrganizationConversations(organizationId: string | null) {
  return useQuery<DashboardConversation[]>({
    queryKey: dashboardQueryKeys.conversations(organizationId),
    queryFn: () => getConversations(requireOrganizationId(organizationId)),
    enabled: Boolean(organizationId),
    ...DASHBOARD_QUERY_OPTIONS,
  });
}

export function useTeams(organizationId: string | null) {
  return useQuery<DashboardListResult<DashboardTeam>>({
    queryKey: dashboardQueryKeys.teams(organizationId),
    queryFn: () => getTeams(requireOrganizationId(organizationId)),
    enabled: Boolean(organizationId),
    ...DASHBOARD_QUERY_OPTIONS,
  });
}
