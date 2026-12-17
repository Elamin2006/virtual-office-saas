"use client";

import { AdminSchedulesPage } from "@/features/schedules/pages/admin-schedules-page";
import { StudentSchedulePage } from "@/features/schedules/pages/student-schedule-page";
import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS, ROLES, type Role } from "@/lib/authorization/permissions";

const SCHEDULE_MANAGER_ROLES: ReadonlySet<Role> = new Set([
  ROLES.PLATFORM_SUPER_ADMIN,
  ROLES.ORGANIZATION_ADMIN,
]);

export function SchedulesPage() {
  const { role, hasPermission } = usePermissions();

  if (role && SCHEDULE_MANAGER_ROLES.has(role)) {
    return (
      <AdminSchedulesPage
        canManage={hasPermission(PERMISSIONS.SCHEDULES_MANAGE)}
      />
    );
  }

  return <StudentSchedulePage />;
}
