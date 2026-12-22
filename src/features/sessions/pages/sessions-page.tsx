"use client";

import { SchedulePageHeader } from "@/components/shared/schedule-page-header";
import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import { SchedulesErrorState } from "@/features/schedules/components/schedules-error-state";
import { getSessionsLoadErrorMessage } from "@/features/schedules/lib/schedule-display";
import { SessionsSkeleton } from "@/features/sessions/components/sessions-skeleton";
import { LiveSessionsPage } from "@/features/sessions/pages/live-sessions-page";
import { SessionsDemoPage } from "@/features/sessions/pages/sessions-demo-page";
import { usePermissions } from "@/hooks/use-permissions";
import { isApiError } from "@/lib/api/errors";
import { PERMISSIONS } from "@/lib/authorization/permissions";

export function SessionsPage() {
  const dashboard = useDashboardContext();
  const { hasPermission } = usePermissions();
  const canFilterMembers = hasPermission(PERMISSIONS.SCHEDULES_MANAGE);

  if (dashboard.isDemoSession) {
    return <SessionsDemoPage />;
  }

  if (dashboard.isPending) {
    return <SessionsSkeleton />;
  }

  if (dashboard.isError) {
    const error = dashboard.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <SchedulePageHeader
          title="My sessions"
          description="View your scheduled sessions and recordings."
        />

        <SchedulesErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load sessions"
          }
          message={getSessionsLoadErrorMessage(error)}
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
        <SchedulePageHeader
          title="My sessions"
          description="View your scheduled sessions and recordings."
        />

        <SchedulesErrorState
          title="No active organization"
          message="Your account does not have an active organization membership, so scheduled sessions can't be loaded."
        />
      </div>
    );
  }

  return (
    <LiveSessionsPage
      key={dashboard.organizationId}
      organizationId={dashboard.organizationId}
      organizationName={dashboard.organization.name}
      timeZone={dashboard.timeZone}
      todayDate={dashboard.todayDate}
      canFilterMembers={canFilterMembers}
    />
  );
}
