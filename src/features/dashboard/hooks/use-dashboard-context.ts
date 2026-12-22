"use client";

import { getDateStringInTimeZone } from "@/features/dashboard/lib/dashboard-formatters";
import { useProfileContext } from "@/features/profile/hooks/use-profile-context";
import { useAppSelector } from "@/stores/hooks";

/**
 * Resolves the active dashboard organization context from the shared `/me`
 * query and the isolated demo authorization state. Live API queries stay
 * disabled for demo sessions and for accounts without an organization.
 */
export function useDashboardContext() {
  const query = useProfileContext();
  const authorizationSource = useAppSelector(
    (state) => state.authorization.source,
  );

  const isDemoSession = authorizationSource === "demo";
  const profile = query.profile;
  const organization = isDemoSession ? null : (profile?.organization ?? null);
  const organizationId = organization?.id ?? null;
  const activeMembershipId = isDemoSession
    ? null
    : (profile?.activeMembership?.id ?? null);
  const timeZone = organization?.timezone ?? null;
  const todayDate = getDateStringInTimeZone(new Date(), timeZone);

  return {
    ...query,
    isDemoSession,
    organization,
    organizationId,
    activeMembershipId,
    timeZone,
    todayDate,
  };
}
