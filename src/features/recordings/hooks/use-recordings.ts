"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  deleteRecording,
  disconnectDrive,
  getDriveConnection,
  getRecording,
  listRecordings,
  retryRecordingUpload,
  startDriveConnection,
  startRecording,
  stopRecording,
  type ConnectDrivePayload,
  type DriveConnectionResource,
  type ListRecordingsQuery,
  type RecordingResource,
  type RecordingsListResult,
} from "@/features/recordings/api/recordings-api";

export const recordingsQueryKeys = {
  all: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "recordings"] as const,
  list: (
    organizationId: string | null,
    query: ListRecordingsQuery = {},
  ) =>
    [
      "organizations",
      organizationId ?? "none",
      "recordings",
      "list",
      query.workspaceId ?? "all",
      query.roomId ?? "all",
      query.status ?? "all",
      query.uploadStatus ?? "all",
      query.from ?? "",
      query.to ?? "",
      query.search ?? "",
    ] as const,
  detail: (organizationId: string | null, recordingId: string | null) =>
    [
      "organizations",
      organizationId ?? "none",
      "recordings",
      "detail",
      recordingId ?? "none",
    ] as const,
  drive: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "drive"] as const,
};

const RECORDINGS_QUERY_OPTIONS = {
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

function hasActiveRecording(result: RecordingsListResult | undefined): boolean {
  if (!result) {
    return false;
  }

  return result.items.some(
    (item) =>
      item.status === "recording" ||
      item.upload_status === "pending" ||
      item.upload_status === "uploading" ||
      item.upload_status === "retrying",
  );
}

export function useDriveConnection(
  organizationId: string | null,
  enabled = true,
) {
  return useQuery<DriveConnectionResource>({
    queryKey: recordingsQueryKeys.drive(organizationId),
    queryFn: () => getDriveConnection(requireOrganizationId(organizationId)),
    enabled: Boolean(organizationId) && enabled,
    ...RECORDINGS_QUERY_OPTIONS,
  });
}

export function useRecordingsList(
  organizationId: string | null,
  query: ListRecordingsQuery = {},
) {
  return useQuery<RecordingsListResult>({
    queryKey: recordingsQueryKeys.list(organizationId, query),
    queryFn: () =>
      listRecordings(requireOrganizationId(organizationId), query),
    enabled: Boolean(organizationId),
    placeholderData: keepPreviousData,
    ...RECORDINGS_QUERY_OPTIONS,
    refetchInterval: (currentQuery) =>
      hasActiveRecording(currentQuery.state.data) ? 5_000 : false,
  });
}

export function useRecordingDetail(
  organizationId: string | null,
  recordingId: string | null,
  enabled = true,
) {
  return useQuery<RecordingResource>({
    queryKey: recordingsQueryKeys.detail(organizationId, recordingId),
    queryFn: () =>
      getRecording(
        requireOrganizationId(organizationId),
        recordingId ?? "",
      ),
    enabled: Boolean(organizationId && recordingId) && enabled,
    ...RECORDINGS_QUERY_OPTIONS,
  });
}

export function useConnectDrive(organizationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation<string, Error, ConnectDrivePayload | undefined>({
    mutationFn: (payload) =>
      startDriveConnection(requireOrganizationId(organizationId), payload),
    onSuccess: () => {
      if (!organizationId) {
        return;
      }

      void queryClient.invalidateQueries({
        queryKey: recordingsQueryKeys.drive(organizationId),
      });
    },
  });
}

export function useDisconnectDrive(organizationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, void>({
    mutationFn: () => disconnectDrive(requireOrganizationId(organizationId)),
    onSuccess: () => {
      if (!organizationId) {
        return;
      }

      void queryClient.invalidateQueries({
        queryKey: recordingsQueryKeys.drive(organizationId),
      });
    },
  });
}

export interface StartRecordingVariables {
  workspaceId: string;
  roomId: string;
  consent: true;
}

export function useStartRecording(organizationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation<RecordingResource, Error, StartRecordingVariables>({
    mutationFn: ({ workspaceId, roomId, consent }) =>
      startRecording(
        requireOrganizationId(organizationId),
        workspaceId,
        roomId,
        { consent },
      ),
    onSuccess: (recording) => {
      if (!organizationId) {
        return;
      }

      queryClient.setQueryData(
        recordingsQueryKeys.detail(organizationId, recording.id),
        recording,
      );
      void queryClient.invalidateQueries({
        queryKey: recordingsQueryKeys.all(organizationId),
      });
    },
  });
}

export interface RecordingIdVariables {
  recordingId: string;
}

export function useStopRecording(organizationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation<RecordingResource, Error, RecordingIdVariables>({
    mutationFn: ({ recordingId }) =>
      stopRecording(requireOrganizationId(organizationId), recordingId),
    onSuccess: (recording, variables) => {
      if (!organizationId) {
        return;
      }

      queryClient.setQueryData(
        recordingsQueryKeys.detail(organizationId, variables.recordingId),
        recording,
      );
      void queryClient.invalidateQueries({
        queryKey: recordingsQueryKeys.all(organizationId),
      });
    },
  });
}

export function useRetryRecordingUpload(organizationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation<RecordingResource, Error, RecordingIdVariables>({
    mutationFn: ({ recordingId }) =>
      retryRecordingUpload(requireOrganizationId(organizationId), recordingId),
    onSuccess: (recording, variables) => {
      if (!organizationId) {
        return;
      }

      queryClient.setQueryData(
        recordingsQueryKeys.detail(organizationId, variables.recordingId),
        recording,
      );
      void queryClient.invalidateQueries({
        queryKey: recordingsQueryKeys.all(organizationId),
      });
    },
  });
}

export function useDeleteRecording(organizationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, RecordingIdVariables>({
    mutationFn: ({ recordingId }) =>
      deleteRecording(requireOrganizationId(organizationId), recordingId),
    onSuccess: (_data, variables) => {
      if (!organizationId) {
        return;
      }

      queryClient.removeQueries({
        queryKey: recordingsQueryKeys.detail(
          organizationId,
          variables.recordingId,
        ),
      });
      void queryClient.invalidateQueries({
        queryKey: recordingsQueryKeys.all(organizationId),
      });
    },
  });
}
