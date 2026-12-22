"use client";

import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import { RoomsPageHeader } from "@/features/rooms/components/rooms-page-header";
import { RoomsSkeleton } from "@/features/rooms/components/rooms-skeleton";
import { LiveRoomsPage } from "@/features/rooms/pages/live-rooms-page";
import { RoomsDemoPage } from "@/features/rooms/pages/rooms-demo-page";
import { WorkspacesErrorState } from "@/features/workspaces/components/workspaces-error-state";
import { getWorkspacesLoadErrorMessage } from "@/features/workspaces/lib/workspace-display";
import { usePermissions } from "@/hooks/use-permissions";
import { isApiError } from "@/lib/api/errors";
import { PERMISSIONS } from "@/lib/authorization/permissions";

export function RoomsPage() {
  const dashboard = useDashboardContext();
  const { hasPermission } = usePermissions();
  const canManageRooms = hasPermission(PERMISSIONS.ROOMS_MANAGE);

  if (dashboard.isDemoSession) {
    return <RoomsDemoPage />;
  }

  if (dashboard.isPending) {
    return <RoomsSkeleton />;
  }

  if (dashboard.isError) {
    const error = dashboard.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <RoomsPageHeader
          summary="Rooms"
          canCreate={false}
          onCreateRoom={() => undefined}
        />

        <WorkspacesErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load rooms"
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
        <RoomsPageHeader
          summary="Rooms"
          canCreate={false}
          onCreateRoom={() => undefined}
        />

        <WorkspacesErrorState
          title="No active organization"
          message="Your account does not have an active organization membership, so rooms can't be loaded."
        />
      </div>
    );
  }

  return (
    <LiveRoomsPage
      key={dashboard.organizationId}
      organizationId={dashboard.organizationId}
      organizationName={dashboard.organization.name}
      canManageRooms={canManageRooms}
    />
  );
}
