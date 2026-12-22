"use client";

import { Suspense } from "react";

import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import { RecordingsPageHeader } from "@/features/recordings/components/recordings-page-header";
import { RecordingsSkeleton } from "@/features/recordings/components/recordings-skeleton";
import { getRecordingsErrorMessage } from "@/features/recordings/lib/recordings-display";
import { LiveRecordingsPage } from "@/features/recordings/pages/live-recordings-page";
import { RecordingsDemoPage } from "@/features/recordings/pages/recordings-demo-page";
import { usePermissions } from "@/hooks/use-permissions";
import { isApiError } from "@/lib/api/errors";
import { PERMISSIONS, ROLES } from "@/lib/authorization/permissions";

export function RecordingsPage() {
  const dashboard = useDashboardContext();
  const { hasPermission, role } = usePermissions();
  const canManageDrive = hasPermission(PERMISSIONS.DRIVE_MANAGE);
  const canManageRecordings = role === ROLES.ORGANIZATION_ADMIN;

  if (dashboard.isDemoSession) {
    return <RecordingsDemoPage />;
  }

  if (dashboard.isPending) {
    return <RecordingsSkeleton />;
  }

  if (dashboard.isError) {
    const error = dashboard.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <RecordingsPageHeader
          title="Recordings"
          description="Finished recordings upload to Google Drive automatically."
        />

        <DashboardErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load recordings"
          }
          message={getRecordingsErrorMessage(
            error,
            "Check your connection and try again.",
          )}
          onRetry={() => void dashboard.refetch()}
          isRetrying={dashboard.isFetching}
        />
      </div>
    );
  }

  if (!dashboard.organization || !dashboard.organizationId) {
    return (
      <div className="flex w-full flex-col gap-5">
        <RecordingsPageHeader
          title="Recordings"
          description="Finished recordings upload to Google Drive automatically."
        />

        <DashboardErrorState
          title="No active organization"
          message="Your account does not have an active organization membership, so recordings can't be loaded."
        />
      </div>
    );
  }

  return (
    <Suspense fallback={<RecordingsSkeleton />}>
      <LiveRecordingsPage
        key={dashboard.organizationId}
        organizationId={dashboard.organizationId}
        organizationName={dashboard.organization.name}
        timeZone={dashboard.timeZone}
        activeMembershipId={dashboard.activeMembershipId}
        canManageDrive={canManageDrive}
        canManageRecordings={canManageRecordings}
      />
    </Suspense>
  );
}
