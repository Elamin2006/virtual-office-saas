"use client";

import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import { MembersErrorState } from "@/features/members/components/members-error-state";
import { MembersPageHeader } from "@/features/members/components/members-page-header";
import { MembersSkeleton } from "@/features/members/components/members-skeleton";
import { getMembersLoadErrorMessage } from "@/features/members/lib/member-display";
import { LiveMembersPage } from "@/features/members/pages/live-members-page";
import { MembersDemoPage } from "@/features/members/pages/members-demo-page";
import { usePermissions } from "@/hooks/use-permissions";
import { isApiError } from "@/lib/api/errors";
import { PERMISSIONS } from "@/lib/authorization/permissions";

export function MembersPage() {
  const dashboard = useDashboardContext();
  const { hasPermission } = usePermissions();
  const canManage = hasPermission(PERMISSIONS.MEMBERS_MANAGE);

  if (dashboard.isDemoSession) {
    return <MembersDemoPage />;
  }

  if (dashboard.isPending) {
    return <MembersSkeleton />;
  }

  if (dashboard.isError) {
    const error = dashboard.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <MembersPageHeader
          summary="Members"
          canInvite={false}
          onInvite={() => undefined}
        />

        <MembersErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load members"
          }
          message={getMembersLoadErrorMessage(error)}
          isUnauthorized={isUnauthorized}
          onRetry={() => void dashboard.refetch()}
          isRetrying={dashboard.isFetching}
        />
      </div>
    );
  }

  if (!dashboard.organization || !dashboard.organizationId) {
    return (
      <div className="flex w-full flex-col gap-5">
        <MembersPageHeader
          summary="Members"
          canInvite={false}
          onInvite={() => undefined}
        />

        <MembersErrorState
          title="No active organization"
          message="Your account does not have an active organization membership, so members can't be loaded."
        />
      </div>
    );
  }

  return (
    <LiveMembersPage
      key={dashboard.organizationId}
      organizationId={dashboard.organizationId}
      organizationName={dashboard.organization.name}
      timeZone={dashboard.timeZone}
      canManage={canManage}
    />
  );
}
