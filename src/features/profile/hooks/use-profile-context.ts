"use client";

import { useMemo } from "react";

import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import { deriveProfileContext } from "@/features/profile/lib/profile-context";

/**
 * Derives profile and organization context from the shared `/me` React Query
 * cache entry. It does not trigger a duplicate `/me` request.
 */
export function useProfileContext() {
  const query = useAuthSession();

  const profile = useMemo(
    () => (query.data ? deriveProfileContext(query.data) : null),
    [query.data],
  );

  return {
    ...query,
    profile,
  };
}
