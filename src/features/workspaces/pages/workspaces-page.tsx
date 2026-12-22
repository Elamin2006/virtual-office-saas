"use client";

import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import { WorkspacesErrorState } from "@/features/workspaces/components/workspaces-error-state";
import { WorkspacesPageHeader } from "@/features/workspaces/components/workspaces-page-header";
import { WorkspacesSkeleton } from "@/features/workspaces/components/workspaces-skeleton";
import { getWorkspacesLoadErrorMessage } from "@/features/workspaces/lib/workspace-display";
import { LiveWorkspacesPage } from "@/features/workspaces/pages/live-workspaces-page";
import { WorkspacesDemoPage } from "@/features/workspaces/pages/workspaces-demo-page";
import { usePermissions } from "@/hooks/use-permissions";
import { isApiError } from "@/lib/api/errors";
import { PERMISSIONS } from "@/lib/authorization/permissions";

export function WorkspacesPage() {
  const dashboard = useDashboardContext();
  const { hasPermission } = usePermissions();
  const canManageWorkspaces = hasPermission(PERMISSIONS.WORKSPACES_MANAGE);
  const canManageRooms = hasPermission(PERMISSIONS.ROOMS_MANAGE);

  if (dashboard.isDemoSession) {
    return <WorkspacesDemoPage />;
  }

  if (dashboard.isPending) {
    return <WorkspacesSkeleton />;
  }

  if (dashboard.isError) {
    const error = dashboard.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <WorkspacesPageHeader
          summary="Workspaces"
          canCreate={false}
          onCreate={() => undefined}
        />

        <WorkspacesErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load workspaces"
          }
          message={getWorkspacesLoadErrorMessage(error)}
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
        <WorkspacesPageHeader
          summary="Workspaces"
          canCreate={false}
          onCreate={() => undefined}
        />

        <WorkspacesErrorState
          title="No active organization"
          message="Your account does not have an active organization membership, so workspaces can't be loaded."
        />
      </div>
    );
  }

  return (
    <LiveWorkspacesPage
      key={dashboard.organizationId}
      organizationId={dashboard.organizationId}
      organizationName={dashboard.organization.name}
      timeZone={dashboard.timeZone}
      canManageWorkspaces={canManageWorkspaces}
      canManageRooms={canManageRooms}
    />
  );
}
