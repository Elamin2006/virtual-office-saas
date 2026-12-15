import { notFound } from "next/navigation";

import { DashboardPermissionPage } from "@/features/dashboard/pages/dashboard-permission-page";
import { PERMISSIONS } from "@/lib/authorization/permissions";

interface DashboardPageProps {
  params: Promise<{
    section?: string[];
  }>;
}

const DASHBOARD_SECTIONS = {
  platform: {
    title: "Platform management",
    permission: PERMISSIONS.PLATFORM_MANAGE,
  },
  members: {
    title: "Members",
    permission: PERMISSIONS.MEMBERS_VIEW,
  },
  schedules: {
    title: "Schedules",
    permission: PERMISSIONS.SCHEDULES_VIEW_OWN,
  },
  workspaces: {
    title: "Workspaces",
    permission: PERMISSIONS.WORKSPACES_VIEW,
  },
  "guest-space": {
    title: "Guest space",
    permission: PERMISSIONS.GUEST_SPACE_JOIN,
  },
  attendance: {
    title: "Attendance",
    permission: PERMISSIONS.ATTENDANCE_VIEW_OWN,
  },
  reports: {
    title: "Reports",
    permission: PERMISSIONS.REPORTS_VIEW,
  },
  sessions: {
    title: "Sessions",
    permission: PERMISSIONS.SESSIONS_JOIN,
  },
  settings: {
    title: "Settings",
    permission: PERMISSIONS.POLICIES_MANAGE,
  },
} as const;

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { section } = await params;

  // Dashboard overview must also require explicit permission.
  if (!section || section.length === 0) {
    return (
      <DashboardPermissionPage
        section="Overview"
        permission={PERMISSIONS.DASHBOARD_VIEW}
      />
    );
  }

  // Only one section segment is supported.
  if (section.length !== 1) {
    notFound();
  }

  const currentSection =
    DASHBOARD_SECTIONS[section[0] as keyof typeof DASHBOARD_SECTIONS];

  if (!currentSection) {
    notFound();
  }

  return (
    <DashboardPermissionPage
      section={currentSection.title}
      permission={currentSection.permission}
    />
  );
}
