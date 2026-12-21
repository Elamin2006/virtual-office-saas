"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getSessions } from "@/features/auth/api/sessions-api";
import {
  revokeOtherSessions,
  revokeSession,
} from "@/features/auth/action/session-actions";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";

export function useAuthSessions(enabled = true) {
  return useQuery({
    queryKey: authQueryKeys.sessions,
    queryFn: getSessions,
    enabled,
    retry: false,
  });
}

export function useRevokeOtherSessions() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: revokeOtherSessions,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: authQueryKeys.sessions,
      });
    },
  });
}

export function useRevokeSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: revokeSession,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: authQueryKeys.sessions,
      });
    },
  });
}
