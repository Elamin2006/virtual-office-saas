"use client";

import { SchedulePageHeader } from "@/components/shared/schedule-page-header";
import { AttendanceErrorState } from "@/features/attendance/components/attendance-error-state";
import { LiveAttendanceSkeleton } from "@/features/attendance/components/live-attendance-skeleton";
import { getAttendanceLoadErrorMessage } from "@/features/attendance/lib/attendance-display";
import { LiveAttendancePage } from "@/features/attendance/pages/live-attendance-page";
import { StudentAttendanceDemoPage } from "@/features/attendance/pages/student-attendance-demo-page";
import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import { usePermissions } from "@/hooks/use-permissions";
import { isApiError } from "@/lib/api/errors";
import { PERMISSIONS, ROLES } from "@/lib/authorization/permissions";

export function StudentAttendancePage() {
  const dashboard = useDashboardContext();
  const { role, hasPermission } = usePermissions();

  const canCorrect = hasPermission(PERMISSIONS.ATTENDANCE_CORRECT);
  const isAdmin =
    role === ROLES.ORGANIZATION_ADMIN || role === ROLES.PLATFORM_SUPER_ADMIN;

  if (dashboard.isDemoSession) {
    return <StudentAttendanceDemoPage />;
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
          title="Students’ attendance"
          description="Attendance records scoped to your role by the backend."
        />

        <AttendanceErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load student attendance"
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
          title="Students’ attendance"
          description="Attendance records scoped to your role by the backend."
        />

        <AttendanceErrorState
          title="No active organization"
          message="Your account does not have an active organization membership, so student attendance can't be loaded."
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
      title="Students’ attendance"
      description={
        isAdmin
          ? `Verified attendance records and review queue for ${dashboard.organization.name}.`
          : `Attendance records visible to you in ${dashboard.organization.name}. The backend scopes records to your assigned students; admins apply manual corrections.`
      }
      canCorrect={canCorrect}
      canRequestReview={!isAdmin}
      canExportCsv={isAdmin}
    />
  );
}
