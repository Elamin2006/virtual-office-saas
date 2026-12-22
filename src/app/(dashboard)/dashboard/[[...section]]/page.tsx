import { notFound } from "next/navigation";

import { AccountSessionsPage } from "@/features/account-sessions/pages/account-sessions-page";
import { AccessLinksPage } from "@/features/access-links/pages/access-links-page";
import { AttendancePage } from "@/features/attendance/pages/attendance-page";
import { StudentAttendancePage } from "@/features/attendance/pages/student-attendance-page";
import { AuditLogPage } from "@/features/audit-log/pages/audit-log-page";
import { DashboardHomePage } from "@/features/dashboard-home/pages/dashboard-home-page";
import { DashboardPermissionPage } from "@/features/dashboard/pages/dashboard-permission-page";
import { MembersPage } from "@/features/members/pages/members-page";
import { MessagesPage } from "@/features/messages/pages/messages-page";
import { PreferencesPage } from "@/features/preferences/pages/preferences-page";
import { ProfilePage } from "@/features/profile/pages/profile-page";
import { RecordingsPage } from "@/features/recordings/pages/recordings-page";
import { ReportsPage } from "@/features/reports/pages/reports-page";
import { RoomsPage } from "@/features/rooms/pages/rooms-page";
import { SchedulesPage } from "@/features/schedules/pages/schedules-page";
import { SessionsPage } from "@/features/sessions/pages/sessions-page";
import { StudentsPage } from "@/features/students/pages/students-page";
import { VirtualOfficePage } from "@/features/virtual-office/pages/virtual-office-page";
import { WorkspacesPage } from "@/features/workspaces/pages/workspaces-page";
import { PlanBillingPage } from "@/features/plan-billing/pages/plan-billing-page";

import { PERMISSIONS } from "@/lib/authorization/permissions";

interface DashboardPageProps {
  params: Promise<{
    section?: string[];
  }>;
}

const DASHBOARD_SECTIONS = {
  "virtual-office": {
    title: "Virtual office",
    permission: PERMISSIONS.SESSIONS_JOIN,
  },
  messages: {
    title: "Message",
    permission: PERMISSIONS.SESSIONS_COMMUNICATE,
  },
  platform: {
    title: "Platform management",
    permission: PERMISSIONS.PLATFORM_MANAGE,
  },
  members: {
    title: "Members",
    permission: PERMISSIONS.MEMBERS_VIEW,
  },
  students: {
    title: "Students",
    permission: PERMISSIONS.ATTENDANCE_VIEW_STUDENTS,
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
    title: "Today’s attendance",
    permission: PERMISSIONS.ATTENDANCE_VIEW_ORGANIZATION,
  },
  "student-attendance": {
    title: "Student attendance",
    permission: PERMISSIONS.ATTENDANCE_VIEW_STUDENTS,
  },
  reports: {
    title: "Reports",
    permission: PERMISSIONS.REPORTS_VIEW,
  },
  sessions: {
    title: "Sessions",
    permission: PERMISSIONS.SESSIONS_JOIN,
  },
  rooms: {
    title: "Rooms",
    permission: PERMISSIONS.ROOMS_JOIN,
  },
  recordings: {
    title: "Recording",
    permission: PERMISSIONS.SESSIONS_JOIN,
  },
  "access-links": {
    title: "Access Link",
    permission: PERMISSIONS.LINKS_MANAGE,
  },
  "audit-log": {
    title: "Audit log",
    permission: PERMISSIONS.AUDIT_LOG_VIEW,
  },
  "plan-billing": {
    title: "Plan & Billing",
    permission: PERMISSIONS.BILLING_VIEW,
  },
  preferences: {
    title: "Preferences",
    permission: PERMISSIONS.DASHBOARD_VIEW,
  },
  "account-sessions": {
    title: "Active sessions",
    permission: PERMISSIONS.DASHBOARD_VIEW,
  },
  profile: {
    title: "Profile & organization",
    permission: PERMISSIONS.DASHBOARD_VIEW,
  },
  settings: {
    title: "Settings",
    permission: PERMISSIONS.POLICIES_MANAGE,
  },
} as const;

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { section } = await params;

  if (!section || section.length === 0) {
    return (
      <DashboardPermissionPage
        section="Overview"
        permission={PERMISSIONS.DASHBOARD_VIEW}
      >
        <DashboardHomePage />
      </DashboardPermissionPage>
    );
  }

  if (section.length !== 1) {
    notFound();
  }

  const sectionKey = section[0];

  const currentSection =
    DASHBOARD_SECTIONS[sectionKey as keyof typeof DASHBOARD_SECTIONS];

  if (!currentSection) {
    notFound();
  }

  const content =
    sectionKey === "virtual-office" ? (
      <VirtualOfficePage />
    ) : sectionKey === "access-links" ? (
      <AccessLinksPage />
    ) : sectionKey === "members" ? (
      <MembersPage />
    ) : sectionKey === "messages" ? (
      <MessagesPage />
    ) : sectionKey === "schedules" ? (
      <SchedulesPage />
    ) : sectionKey === "attendance" ? (
      <AttendancePage />
    ) : sectionKey === "students" ? (
      <StudentsPage />
    ) : sectionKey === "student-attendance" ? (
      <StudentAttendancePage />
    ) : sectionKey === "preferences" ? (
      <PreferencesPage />
    ) : sectionKey === "workspaces" ? (
      <WorkspacesPage />
    ) : sectionKey === "rooms" ? (
      <RoomsPage />
    ) : sectionKey === "recordings" ? (
      <RecordingsPage />
    ) : sectionKey === "reports" ? (
      <ReportsPage />
    ) : sectionKey === "audit-log" ? (
      <AuditLogPage />
    ) : sectionKey === "plan-billing" ? (
      <PlanBillingPage />
    ) : sectionKey === "account-sessions" ? (
      <AccountSessionsPage />
    ) : sectionKey === "profile" ? (
      <ProfilePage />
    ) : sectionKey === "sessions" ? (
      <SessionsPage />
    ) : undefined;

  return (
    <DashboardPermissionPage
      section={currentSection.title}
      permission={currentSection.permission}
    >
      {content}
    </DashboardPermissionPage>
  );
}
