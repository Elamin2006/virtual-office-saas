"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getMembers,
  type MemberRecord,
} from "@/features/members/api/members-api";
import {
  createRoom,
  createWorkspace,
  deleteRoom,
  deleteWorkspace,
  getWorkspace,
  getWorkspaces,
  updateRoom,
  updateWorkspace,
  type CreateRoomPayload,
  type CreateWorkspacePayload,
  type UpdateRoomPayload,
  type WorkspaceMapInput,
  type WorkspaceRecord,
  type WorkspaceRoom,
  type WorkspacesListResult,
} from "@/features/workspaces/api/workspaces-api";

interface NormalizedWorkspacesQuery {
  page: number;
}

function normalizeWorkspacesQuery(
  query: { page?: number } = {},
): NormalizedWorkspacesQuery {
  return {
    page:
      typeof query.page === "number" &&
      Number.isFinite(query.page) &&
      query.page >= 1
        ? Math.floor(query.page)
        : 1,
  };
}

export const workspacesQueryKeys = {
  all: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "workspaces"] as const,
  list: (organizationId: string | null, page: number) =>
    [
      "organizations",
      organizationId ?? "none",
      "workspaces",
      "list",
      page,
    ] as const,
  options: (organizationId: string | null) =>
    [
      "organizations",
      organizationId ?? "none",
      "workspaces",
      "options",
    ] as const,
  detail: (organizationId: string | null, workspaceId: string | null) =>
    [
      "organizations",
      organizationId ?? "none",
      "workspaces",
      "detail",
      workspaceId ?? "none",
    ] as const,
  memberOptions: (organizationId: string | null) =>
    [
      "organizations",
      organizationId ?? "none",
      "members",
      "workspace-options",
    ] as const,
};

const WORKSPACES_QUERY_OPTIONS = {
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

function requireWorkspaceId(workspaceId: string | null): string {
  if (!workspaceId) {
    throw new Error("Workspace id is required.");
  }

  return workspaceId;
}

export function useWorkspaces(
  organizationId: string | null,
  query: { page?: number } = {},
) {
  const normalized = normalizeWorkspacesQuery(query);

  return useQuery<WorkspacesListResult>({
    queryKey: workspacesQueryKeys.list(organizationId, normalized.page),
    queryFn: () =>
      getWorkspaces(requireOrganizationId(organizationId), {
        page: normalized.page,
      }),
    enabled: Boolean(organizationId),
    ...WORKSPACES_QUERY_OPTIONS,
    placeholderData: keepPreviousData,
  });
}

/**
 * Loads every workspace page for pickers. The documented list response is
 * paginated, and no dedicated workspace-options endpoint is documented.
 */
export function useAllWorkspaces(organizationId: string | null) {
  return useQuery<WorkspaceRecord[]>({
    queryKey: workspacesQueryKeys.options(organizationId),
    queryFn: async () => {
      const organization = requireOrganizationId(organizationId);
      const first = await getWorkspaces(organization, { page: 1 });
      const byId = new Map<string, WorkspaceRecord>();

      for (const workspace of first.items) {
        byId.set(workspace.id, workspace);
      }

      for (let page = 2; page <= first.meta.lastPage; page += 1) {
        const next = await getWorkspaces(organization, { page });

        for (const workspace of next.items) {
          byId.set(workspace.id, workspace);
        }

        if (next.items.length === 0) {
          break;
        }
      }

      return Array.from(byId.values());
    },
    enabled: Boolean(organizationId),
    ...WORKSPACES_QUERY_OPTIONS,
  });
}

export function useWorkspace(
  organizationId: string | null,
  workspaceId: string | null,
) {
  return useQuery<WorkspaceRecord>({
    queryKey: workspacesQueryKeys.detail(organizationId, workspaceId),
    queryFn: () =>
      getWorkspace(
        requireOrganizationId(organizationId),
        requireWorkspaceId(workspaceId),
      ),
    enabled: Boolean(organizationId && workspaceId),
    ...WORKSPACES_QUERY_OPTIONS,
  });
}

export function useWorkspaceMemberOptions(
  organizationId: string | null,
  enabled: boolean,
) {
  return useQuery<MemberRecord[]>({
    queryKey: workspacesQueryKeys.memberOptions(organizationId),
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
    ...WORKSPACES_QUERY_OPTIONS,
  });
}

function useInvalidateWorkspaces(organizationId: string | null) {
  const queryClient = useQueryClient();

  return () => {
    if (!organizationId) {
      return;
    }

    void queryClient.invalidateQueries({
      queryKey: workspacesQueryKeys.all(organizationId),
    });
  };
}

export function useCreateWorkspace(organizationId: string | null) {
  const invalidate = useInvalidateWorkspaces(organizationId);

  return useMutation<WorkspaceRecord, Error, CreateWorkspacePayload>({
    mutationFn: (payload) =>
      createWorkspace(requireOrganizationId(organizationId), payload),
    onSuccess: () => {
      invalidate();
    },
  });
}

export interface UpdateWorkspaceVariables {
  workspaceId: string;
  name?: string;
  map: WorkspaceMapInput;
}

export function useUpdateWorkspace(organizationId: string | null) {
  const invalidate = useInvalidateWorkspaces(organizationId);

  return useMutation<WorkspaceRecord, Error, UpdateWorkspaceVariables>({
    mutationFn: ({ workspaceId, name, map }) =>
      updateWorkspace(requireOrganizationId(organizationId), {
        workspaceId,
        name,
        map,
      }),
    onSuccess: () => {
      invalidate();
    },
  });
}

export function useDeleteWorkspace(organizationId: string | null) {
  const queryClient = useQueryClient();
  const invalidate = useInvalidateWorkspaces(organizationId);

  return useMutation<void, Error, string>({
    mutationFn: (workspaceId) =>
      deleteWorkspace(
        requireOrganizationId(organizationId),
        requireWorkspaceId(workspaceId),
      ),
    onSuccess: (_data, workspaceId) => {
      if (organizationId) {
        queryClient.removeQueries({
          queryKey: workspacesQueryKeys.detail(organizationId, workspaceId),
        });
      }

      invalidate();
    },
  });
}

export interface CreateRoomVariables {
  workspaceId: string;
  payload: CreateRoomPayload;
}

export function useCreateRoom(organizationId: string | null) {
  const invalidate = useInvalidateWorkspaces(organizationId);

  return useMutation<WorkspaceRoom, Error, CreateRoomVariables>({
    mutationFn: ({ workspaceId, payload }) =>
      createRoom(
        requireOrganizationId(organizationId),
        requireWorkspaceId(workspaceId),
        payload,
      ),
    onSuccess: () => {
      invalidate();
    },
  });
}

export interface UpdateRoomVariables {
  workspaceId: string;
  roomId: string;
  payload: UpdateRoomPayload;
}

export function useUpdateRoom(organizationId: string | null) {
  const invalidate = useInvalidateWorkspaces(organizationId);

  return useMutation<WorkspaceRoom, Error, UpdateRoomVariables>({
    mutationFn: ({ workspaceId, roomId, payload }) =>
      updateRoom(
        requireOrganizationId(organizationId),
        requireWorkspaceId(workspaceId),
        roomId,
        payload,
      ),
    onSuccess: () => {
      invalidate();
    },
  });
}

export interface DeleteRoomVariables {
  workspaceId: string;
  roomId: string;
}

export function useDeleteRoom(organizationId: string | null) {
  const invalidate = useInvalidateWorkspaces(organizationId);

  return useMutation<void, Error, DeleteRoomVariables>({
    mutationFn: ({ workspaceId, roomId }) =>
      deleteRoom(
        requireOrganizationId(organizationId),
        requireWorkspaceId(workspaceId),
        roomId,
      ),
    onSuccess: () => {
      invalidate();
    },
  });
}
