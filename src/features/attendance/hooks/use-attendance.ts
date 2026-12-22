"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createAttendanceCorrection,
  createCorrectionRequest,
  dismissCorrectionRequest,
  getAttendanceDetail,
  getAttendanceList,
  getCorrectionRequests,
} from "@/features/attendance/api/attendance-api";
import type {
  AttendanceListResult,
  AttendanceSessionRecord,
  CorrectionRequestRecord,
  CorrectionRequestsListResult,
  CorrectionRequestsQuery,
  CreateAttendanceCorrectionPayload,
  CreateCorrectionRequestPayload,
  DismissCorrectionRequestPayload,
} from "@/features/attendance/types/attendance.types";

export const attendanceQueryKeys = {
  all: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "attendance"] as const,
  list: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "attendance", "list"] as const,
  detail: (
    organizationId: string | null,
    attendanceSessionId: string | null,
  ) =>
    [
      "organizations",
      organizationId ?? "none",
      "attendance",
      "detail",
      attendanceSessionId ?? "none",
    ] as const,
  dashboard: (organizationId: string | null) =>
    [
      "organizations",
      organizationId ?? "none",
      "attendance",
      "dashboard",
    ] as const,
  correctionRequestsAll: (organizationId: string | null) =>
    ["organizations", organizationId ?? "none", "correction-requests"] as const,
  correctionRequestsList: (
    organizationId: string | null,
    query: CorrectionRequestsQuery,
  ) =>
    [
      "organizations",
      organizationId ?? "none",
      "correction-requests",
      "list",
      query.status ?? "all",
      query.attendanceSessionId ?? "all",
    ] as const,
};

const ATTENDANCE_QUERY_OPTIONS = {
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

function requireAttendanceSessionId(id: string | null): string {
  if (!id) {
    throw new Error("Attendance session id is required.");
  }

  return id;
}

function useInvalidateAttendance(organizationId: string | null) {
  const queryClient = useQueryClient();

  return () => {
    if (!organizationId) {
      return;
    }

    void queryClient.invalidateQueries({
      queryKey: attendanceQueryKeys.all(organizationId),
    });
    void queryClient.invalidateQueries({
      queryKey: attendanceQueryKeys.correctionRequestsAll(organizationId),
    });
  };
}

export function useAttendanceList(organizationId: string | null) {
  return useQuery<AttendanceListResult>({
    queryKey: attendanceQueryKeys.list(organizationId),
    queryFn: () => getAttendanceList(requireOrganizationId(organizationId)),
    enabled: Boolean(organizationId),
    ...ATTENDANCE_QUERY_OPTIONS,
  });
}

export function useAttendanceDetail(
  organizationId: string | null,
  attendanceSessionId: string | null,
) {
  return useQuery<AttendanceSessionRecord>({
    queryKey: attendanceQueryKeys.detail(organizationId, attendanceSessionId),
    queryFn: () =>
      getAttendanceDetail(
        requireOrganizationId(organizationId),
        requireAttendanceSessionId(attendanceSessionId),
      ),
    enabled: Boolean(organizationId && attendanceSessionId),
    ...ATTENDANCE_QUERY_OPTIONS,
  });
}

export function useCorrectionRequests(
  organizationId: string | null,
  query: CorrectionRequestsQuery = {},
) {
  const normalizedQuery: CorrectionRequestsQuery = {
    status: query.status ?? null,
    attendanceSessionId: query.attendanceSessionId ?? null,
  };

  return useQuery<CorrectionRequestsListResult>({
    queryKey: attendanceQueryKeys.correctionRequestsList(
      organizationId,
      normalizedQuery,
    ),
    queryFn: () =>
      getCorrectionRequests(
        requireOrganizationId(organizationId),
        normalizedQuery,
      ),
    enabled: Boolean(organizationId),
    ...ATTENDANCE_QUERY_OPTIONS,
  });
}

export function useCreateAttendanceCorrection(organizationId: string | null) {
  const queryClient = useQueryClient();
  const invalidate = useInvalidateAttendance(organizationId);

  return useMutation<
    AttendanceSessionRecord,
    Error,
    {
      attendanceSessionId: string;
      payload: CreateAttendanceCorrectionPayload;
    }
  >({
    mutationFn: ({ attendanceSessionId, payload }) =>
      createAttendanceCorrection(
        requireOrganizationId(organizationId),
        requireAttendanceSessionId(attendanceSessionId),
        payload,
      ),
    onSuccess: (updated) => {
      if (organizationId) {
        queryClient.setQueryData<AttendanceSessionRecord>(
          attendanceQueryKeys.detail(organizationId, updated.id),
          updated,
        );
      }

      invalidate();
    },
  });
}

export function useCreateCorrectionRequest(organizationId: string | null) {
  const invalidate = useInvalidateAttendance(organizationId);

  return useMutation<
    CorrectionRequestRecord,
    Error,
    CreateCorrectionRequestPayload
  >({
    mutationFn: (payload) =>
      createCorrectionRequest(requireOrganizationId(organizationId), payload),
    onSuccess: () => {
      invalidate();
    },
  });
}

export function useDismissCorrectionRequest(organizationId: string | null) {
  const invalidate = useInvalidateAttendance(organizationId);

  return useMutation<
    CorrectionRequestRecord,
    Error,
    {
      correctionRequestId: string;
      payload?: DismissCorrectionRequestPayload;
    }
  >({
    mutationFn: ({ correctionRequestId, payload }) =>
      dismissCorrectionRequest(
        requireOrganizationId(organizationId),
        correctionRequestId,
        payload,
      ),
    onSuccess: () => {
      invalidate();
    },
  });
}
