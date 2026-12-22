"use client";

import { getFirstName } from "@/features/profile/lib/profile-display";
import { useProfileContext } from "@/features/profile/hooks/use-profile-context";
import { useAppSelector } from "@/stores/hooks";

/**
 * Resolves the signed-in identity for presentation from the authoritative
 * `/me` response, with the isolated demo authorization session as a fallback.
 *
 * It reuses the shared `/me` React Query cache entry and never performs a
 * separate request.
 */
export function useProfileIdentity() {
  const query = useProfileContext();
  const authorizationSession = useAppSelector(
    (state) => state.authorization.session,
  );

  const profile = query.profile;

  const realName = profile?.user.name?.trim() || "";
  const fallbackName = authorizationSession?.user.name?.trim() || "";
  const resolvedName = realName || fallbackName;
  const displayName = resolvedName || "Cirvo member";
  const firstName = resolvedName ? getFirstName(resolvedName) : null;

  const organizationName =
    profile?.organization?.name ?? authorizationSession?.organization?.name;

  return {
    ...query,
    profile,
    displayName,
    firstName,
    organizationName: organizationName ?? null,
    roleLabel: profile?.roleLabel ?? null,
  };
}
