"use client";

import { useAppSelector } from "@/stores/hooks";
import { isApiError } from "@/lib/api/errors";
import { useOrganization } from "@/features/organization/hooks/use-organization";
import { OrganizationDetailsCard } from "@/features/profile/components/organization-details-card";
import { ProfileAccessCard } from "@/features/profile/components/profile-access-card";
import { ProfileDemoNotice } from "@/features/profile/components/profile-demo-notice";
import { ProfileErrorState } from "@/features/profile/components/profile-error-state";
import { ProfileMembershipsCard } from "@/features/profile/components/profile-memberships-card";
import { ProfileOverviewCard } from "@/features/profile/components/profile-overview-card";
import { ProfilePageHeader } from "@/features/profile/components/profile-page-header";
import { ProfileSkeleton } from "@/features/profile/components/profile-skeleton";
import { ProfileSupportAccessCard } from "@/features/profile/components/profile-support-access-card";
import { useProfileContext } from "@/features/profile/hooks/use-profile-context";

function getLoadErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to view your profile and organization.";
    }

    if (error.status === 403) {
      return "You do not have permission to view this profile.";
    }

    if (error.status === 404) {
      return "Your profile could not be found.";
    }

    if (error.message) {
      return error.message;
    }
  }

  return "We couldn't load your profile and organization. Check your connection and try again.";
}

export function ProfilePage() {
  const query = useProfileContext();
  const profile = query.profile;

  const authorizationSource = useAppSelector(
    (state) => state.authorization.source,
  );

  const isDemoSession = authorizationSource === "demo";

  const activeOrganization = profile?.organization ?? null;

  const organizationQuery = useOrganization(activeOrganization?.id ?? null, {
    initialData: activeOrganization ?? undefined,
    // Treat the membership snapshot from `/me` as immediately stale so the
    // dedicated organization endpoint can refresh it when available.
    initialDataUpdatedAt: 0,
  });

  if (isDemoSession) {
    return (
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5">
        <ProfilePageHeader />
        <ProfileDemoNotice />
      </div>
    );
  }

  if (query.isPending) {
    return (
      <div className="mx-auto w-full max-w-[1600px]">
        <ProfileSkeleton />
      </div>
    );
  }

  if (query.isError) {
    const isUnauthorized =
      isApiError(query.error) && query.error.status === 401;

    return (
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5">
        <ProfilePageHeader />

        <ProfileErrorState
          title="Could not load profile"
          message={getLoadErrorMessage(query.error)}
          onRetry={() => void query.refetch()}
          isRetrying={query.isFetching}
          isUnauthorized={isUnauthorized}
        />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5">
        <ProfilePageHeader />

        <ProfileErrorState
          title="Session required"
          message="Your session has expired. Sign in again to view your profile and organization."
          isUnauthorized
        />
      </div>
    );
  }

  const organization = organizationQuery.data ?? profile.organization;
  const refreshFailed =
    organizationQuery.isError && Boolean(profile.organization);

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5">
      <ProfilePageHeader />

      <div className="grid gap-5 xl:grid-cols-2 xl:items-start">
        <ProfileOverviewCard
          user={profile.user}
          roleLabel={profile.roleLabel}
        />

        <OrganizationDetailsCard
          organization={organization}
          isPlatformAdmin={profile.isPlatformAdmin}
          organizationRoleLabel={profile.organizationRoleLabel}
          membershipStatusLabel={profile.membershipStatusLabel}
          refreshFailed={refreshFailed}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
        <ProfileAccessCard profile={profile} />

        <ProfileMembershipsCard
          memberships={profile.user.memberships ?? []}
          activeMembershipId={profile.activeMembership?.id ?? null}
        />
      </div>

      <ProfileSupportAccessCard grants={profile.user.support_access ?? []} />
    </div>
  );
}
