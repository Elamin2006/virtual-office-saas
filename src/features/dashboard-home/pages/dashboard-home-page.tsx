"use client";

import { usePermissions } from "@/hooks/use-permissions";
import { ROLES } from "@/lib/authorization/permissions";

import { MentorDashboard } from "@/features/dashboard-home/components/mentor-dashboard";
import { StudentDashboard } from "@/features/dashboard-home/components/student-dashboard";
import { OverviewPage } from "@/features/overview/pages/overview-page";

export function DashboardHomePage() {
  const { role } = usePermissions();

  if (role === ROLES.SENIOR_MENTOR) {
    return <MentorDashboard />;
  }

  if (role === ROLES.STUDENT_MEMBER) {
    return <StudentDashboard />;
  }

  return <OverviewPage />;
}
