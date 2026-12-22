"use client";

import { SchedulePageHeader } from "@/components/shared/schedule-page-header";
import { AttendanceErrorState } from "@/features/attendance/components/attendance-error-state";
import { LiveAttendanceSkeleton } from "@/features/attendance/components/live-attendance-skeleton";
import { getAttendanceLoadErrorMessage } from "@/features/attendance/lib/attendance-display";
import { AttendanceDemoPage } from "@/features/attendance/pages/attendance-demo-page";
import { LiveAttendancePage } from "@/features/attendance/pages/live-attendance-page";
import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import { usePermissions } from "@/hooks/use-permissions";
import { isApiError } from "@/lib/api/errors";
import { PERMISSIONS, ROLES } from "@/lib/authorization/permissions";

export function AttendancePage() {
  const dashboard = useDashboardContext();
  const { role, hasPermission } = usePermissions();

  const canCorrect = hasPermission(PERMISSIONS.ATTENDANCE_CORRECT);
  const canViewOrganization = hasPermission(
    PERMISSIONS.ATTENDANCE_VIEW_ORGANIZATION,
  );
  const isAdmin =
    role === ROLES.ORGANIZATION_ADMIN || role === ROLES.PLATFORM_SUPER_ADMIN;

  if (dashboard.isDemoSession) {
    return <AttendanceDemoPage canAdjust={canCorrect} />;
  }

  if (dashboard.isPending) {
    return <LiveAttendanceSkeleton />;
  }

  if (dashboard.isError) {
    const error = dashboard.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <SchedulePageHeader
          title={canViewOrganization ? "Today’s attendance" : "My attendance"}
          description="Attendance records and review requests for your organization."
        />

        <AttendanceErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load attendance"
          }
          message={getAttendanceLoadErrorMessage(error)}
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
          title={canViewOrganization ? "Today’s attendance" : "My attendance"}
          description="Attendance records and review requests for your organization."
        />

        <AttendanceErrorState
          title="No active organization"
          message="Your account does not have an active organization membership, so attendance can't be loaded."
        />
      </div>
    );
  }

  return (
    <LiveAttendancePage
      key={dashboard.organizationId}
      organizationId={dashboard.organizationId}
      organizationName={dashboard.organization.name}
      timeZone={dashboard.timeZone}
      title={canViewOrganization ? "Attendance" : "My attendance"}
      description={
        canViewOrganization
          ? `Verified attendance records and review queue for ${dashboard.organization.name}.`
          : `Your verified attendance records and review requests in ${dashboard.organization.name}.`
      }
      canCorrect={canCorrect}
      // API contract: `POST /correction-requests` is for organization members (not admins).
      canRequestReview={!isAdmin}
      // API contract: CSV export is for organization admins (mentors require undocumented `mentor_id` param handling).
      canExportCsv={isAdmin}
    />
  );
}
