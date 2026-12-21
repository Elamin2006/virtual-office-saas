"use client";

import { useQuery } from "@tanstack/react-query";

import { getMe } from "@/features/auth/api/auth-api";

export const authQueryKeys = {
  me: ["auth", "me"] as const,
  sessions: ["auth", "sessions"] as const,
};

export function useAuthSession() {
  return useQuery({
    queryKey: authQueryKeys.me,
    queryFn: getMe,
    retry: false,
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });
}
