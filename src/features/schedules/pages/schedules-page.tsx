"use client";

import { SchedulePageHeader } from "@/components/shared/schedule-page-header";
import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import { LiveSchedulesSkeleton } from "@/features/schedules/components/live-schedules-skeleton";
import { SchedulesErrorState } from "@/features/schedules/components/schedules-error-state";
import { getSchedulesLoadErrorMessage } from "@/features/schedules/lib/schedule-display";
import { AdminSchedulesPage } from "@/features/schedules/pages/admin-schedules-page";
import { LiveAdminSchedulesPage } from "@/features/schedules/pages/live-admin-schedules-page";
import { LiveMemberSchedulePage } from "@/features/schedules/pages/live-member-schedule-page";
import { StudentSchedulePage } from "@/features/schedules/pages/student-schedule-page";
import { usePermissions } from "@/hooks/use-permissions";
import { isApiError } from "@/lib/api/errors";
import { PERMISSIONS, ROLES, type Role } from "@/lib/authorization/permissions";

const SCHEDULE_MANAGER_ROLES: ReadonlySet<Role> = new Set([
  ROLES.PLATFORM_SUPER_ADMIN,
  ROLES.ORGANIZATION_ADMIN,
]);

export function SchedulesPage() {
  const dashboard = useDashboardContext();
  const { role, hasPermission } = usePermissions();
  const canManage = hasPermission(PERMISSIONS.SCHEDULES_MANAGE);

  if (dashboard.isDemoSession) {
    if (role && SCHEDULE_MANAGER_ROLES.has(role)) {
      return <AdminSchedulesPage canManage={canManage} />;
    }

    return <StudentSchedulePage />;
  }

  if (dashboard.isPending) {
    return <LiveSchedulesSkeleton />;
  }

  if (dashboard.isError) {
    const error = dashboard.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <SchedulePageHeader
          title="Schedules"
          description="Manage schedules and view scheduled sessions for your organization."
        />

        <SchedulesErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load schedules"
          }
          message={getSchedulesLoadErrorMessage(error)}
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
          title="Schedules"
          description="Manage schedules and view scheduled sessions for your organization."
        />

        <SchedulesErrorState
          title="No active organization"
          message="Your account does not have an active organization membership, so schedules can't be loaded."
        />
      </div>
    );
  }

  if (canManage) {
    return (
      <LiveAdminSchedulesPage
        key={dashboard.organizationId}
        organizationId={dashboard.organizationId}
        organizationName={dashboard.organization.name}
        timeZone={dashboard.timeZone}
        todayDate={dashboard.todayDate}
        canManage={canManage}
      />
    );
  }

  return (
    <LiveMemberSchedulePage
      key={dashboard.organizationId}
      organizationId={dashboard.organizationId}
      timeZone={dashboard.timeZone}
      todayDate={dashboard.todayDate}
    />
  );
}
