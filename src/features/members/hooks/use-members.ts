"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import type {
  MembershipStatus,
  OrgRole,
} from "@/features/auth/types/auth";
import {
  createMember,
  getMember,
  getMembers,
  revokeMemberSessions,
  updateMember,
  type CreateMemberPayload,
  type MemberRecord,
  type MembersListResult,
  type MemberUpdatableStatus,
} from "@/features/members/api/members-api";

export interface UseMembersQuery {
  role?: OrgRole | null;
  status?: MembershipStatus | null;
  search?: string;
  teamId?: string | null;
  page?: number;
}

interface NormalizedMembersQuery {
  role: OrgRole | null;
  status: MembershipStatus | null;
  search: string;
  teamId: string | null;
  page: number;
}

function normalizeMembersQuery(
  query: UseMembersQuery,
): NormalizedMembersQuery {
  return {
    role: query.role ?? null,
    status: query.status ?? null,
    search: query.search?.trim() ?? "",
    teamId: query.teamId ?? null,
    page:
      typeof query.page === "number" &&
      Number.isFinite(query.page) &&
      query.page >= 1
        ? Math.floor(query.page)
        : 1,
  };
}

export const membersQueryKeys = {
  all: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "members"] as const,
  list: (
    organizationId: string | null,
    query: NormalizedMembersQuery,
  ) =>
    [
      "organizations",
      organizationId ?? "none",
      "members",
      "list",
      query.role ?? "all",
      query.status ?? "all",
      query.search,
      query.teamId ?? "all",
      query.page,
    ] as const,
  detail: (organizationId: string | null, membershipId: string | null) =>
    [
      "organizations",
      organizationId ?? "none",
      "members",
      "detail",
      membershipId ?? "none",
    ] as const,
};

const MEMBERS_QUERY_OPTIONS = {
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

function requireMembershipId(membershipId: string | null): string {
  if (!membershipId) {
    throw new Error("Membership id is required.");
  }

  return membershipId;
}

export function useMembers(
  organizationId: string | null,
  query: UseMembersQuery = {},
) {
  const normalized = normalizeMembersQuery(query);

  return useQuery<MembersListResult>({
    queryKey: membersQueryKeys.list(organizationId, normalized),
    queryFn: () =>
      getMembers(requireOrganizationId(organizationId), {
        role: normalized.role,
        status: normalized.status,
        search: normalized.search,
        teamId: normalized.teamId,
        page: normalized.page,
      }),
    enabled: Boolean(organizationId),
    ...MEMBERS_QUERY_OPTIONS,
    placeholderData: keepPreviousData,
  });
}

export function useMember(
  organizationId: string | null,
  membershipId: string | null,
) {
  return useQuery<MemberRecord>({
    queryKey: membersQueryKeys.detail(organizationId, membershipId),
    queryFn: () =>
      getMember(
        requireOrganizationId(organizationId),
        requireMembershipId(membershipId),
      ),
    enabled: Boolean(organizationId && membershipId),
    ...MEMBERS_QUERY_OPTIONS,
  });
}

export function useCreateMember(organizationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation<MemberRecord, Error, CreateMemberPayload>({
    mutationFn: (payload) =>
      createMember(requireOrganizationId(organizationId), payload),
    onSuccess: () => {
      if (!organizationId) {
        return;
      }

      void queryClient.invalidateQueries({
        queryKey: membersQueryKeys.all(organizationId),
      });
    },
  });
}

export interface UpdateMemberVariables {
  membershipId: string;
  role?: OrgRole;
  status?: MemberUpdatableStatus;
  reason?: string;
}

export function useUpdateMember(organizationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation<MemberRecord, Error, UpdateMemberVariables>({
    mutationFn: ({ membershipId, role, status, reason }) =>
      updateMember(requireOrganizationId(organizationId), membershipId, {
        role,
        status,
        reason,
      }),
    onSuccess: () => {
      if (!organizationId) {
        return;
      }

      void queryClient.invalidateQueries({
        queryKey: membersQueryKeys.all(organizationId),
      });
    },
  });
}

export interface RevokeMemberSessionsVariables {
  membershipId: string;
  reason?: string;
}

export function useRevokeMemberSessions(organizationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation<MemberRecord, Error, RevokeMemberSessionsVariables>({
    mutationFn: ({ membershipId, reason }) =>
      revokeMemberSessions(
        requireOrganizationId(organizationId),
        membershipId,
        reason,
      ),
    onSuccess: () => {
      if (!organizationId) {
        return;
      }

      void queryClient.invalidateQueries({
        queryKey: membersQueryKeys.all(organizationId),
      });
    },
  });
}
