"use client";

import { usePathname } from "next/navigation";

import { AccountSessionsSkeleton } from "@/features/account-sessions/components/account-sessions-skeleton";
import { AuditLogSkeleton } from "@/features/audit-log/components/audit-log-skeleton";
import { AttendanceSkeleton } from "@/features/attendance/components/attendance-skeleton";
import { StudentAttendanceSkeleton } from "@/features/attendance/components/student-attendance-skeleton";
import { DashboardHomeSkeleton } from "@/features/dashboard-home/components/dashboard-home-skeleton";
import { OverviewSkeleton } from "@/features/overview/components/overview-skeleton";
import { DashboardSidebarSkeleton } from "@/features/dashboard/components/dashboard-sidebar-skeleton";
import { DashboardTopbarSkeleton } from "@/features/dashboard/components/dashboard-topbar-skeleton";
import { MembersSkeleton } from "@/features/members/components/members-skeleton";
import { MessagesSkeleton } from "@/features/messages/components/messages-skeleton";
import { PreferencesSkeleton } from "@/features/preferences/components/preferences-skeleton";
import { RecordingsSkeleton } from "@/features/recordings/components/recordings-skeleton";
import { ReportsSkeleton } from "@/features/reports/components/reports-skeleton";
import { RoomsSkeleton } from "@/features/rooms/components/rooms-skeleton";
import { ScheduleSkeleton } from "@/features/schedules/components/schedule-skeleton";
import { SessionsSkeleton } from "@/features/sessions/components/sessions-skeleton";
import { VirtualOfficeSkeleton } from "@/features/virtual-office/components/virtual-office-skeleton";
import { PlanBillingSkeleton } from "@/features/plan-billing/components/plan-billing-skeleton";
import { usePermissions } from "@/hooks/use-permissions";
import { ROLES } from "@/lib/authorization/permissions";

export function DashboardRouteSkeleton() {
  const pathname = usePathname();
  const { role } = usePermissions();

  const isOverviewRoute = pathname === "/dashboard";
  const usesDashboardHomeSkeleton =
    role === ROLES.SENIOR_MENTOR || role === ROLES.STUDENT_MEMBER;
  const isAuditLogRoute = pathname.startsWith("/dashboard/audit-log");
  const isVirtualOfficeRoute = pathname.startsWith("/dashboard/virtual-office");
  const isMessagesRoute = pathname.startsWith("/dashboard/messages");
  const isMembersRoute = pathname.startsWith("/dashboard/members");
  const isSchedulesRoute = pathname.startsWith("/dashboard/schedules");
  const isStudentAttendanceRoute = pathname.startsWith(
    "/dashboard/student-attendance",
  );
  const isAttendanceRoute = pathname.startsWith("/dashboard/attendance");
  const isPreferencesRoute = pathname.startsWith("/dashboard/preferences");
  const isRecordingsRoute = pathname.startsWith("/dashboard/recordings");
  const isReportsRoute = pathname.startsWith("/dashboard/reports");
  const isRoomsRoute = pathname.startsWith("/dashboard/rooms");
  const isPlanBillingRoute = pathname.startsWith("/dashboard/plan-billing");
  const isAccountSessionsRoute = pathname.startsWith(
    "/dashboard/account-sessions",
  );
  const isSessionsRoute = pathname.startsWith("/dashboard/sessions");

  return (
    <div
      aria-label="Loading dashboard"
      aria-busy="true"
      className="min-h-dvh bg-muted/30 text-foreground lg:grid lg:grid-cols-[264px_minmax(0,1fr)]"
    >
      <DashboardSidebarSkeleton />

      <div className="flex min-w-0 flex-col">
        <DashboardTopbarSkeleton />

        {isOverviewRoute ? (
          <div className="min-h-[60vh] space-y-6 p-4 sm:p-6 lg:p-8">
            {usesDashboardHomeSkeleton ? (
              <DashboardHomeSkeleton
                variant={
                  role === ROLES.STUDENT_MEMBER ? "student" : "mentor"
                }
              />
            ) : (
              <OverviewSkeleton />
            )}
          </div>
        ) : isAuditLogRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <AuditLogSkeleton />
          </div>
        ) : isVirtualOfficeRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <VirtualOfficeSkeleton />
          </div>
        ) : isMembersRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <MembersSkeleton />
          </div>
        ) : isMessagesRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <MessagesSkeleton />
          </div>
        ) : isSchedulesRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <ScheduleSkeleton />
          </div>
        ) : isStudentAttendanceRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <StudentAttendanceSkeleton />
          </div>
        ) : isAttendanceRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <AttendanceSkeleton />
          </div>
        ) : isPreferencesRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <PreferencesSkeleton />
          </div>
        ) : isRecordingsRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <RecordingsSkeleton />
          </div>
        ) : isReportsRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <ReportsSkeleton />
          </div>
        ) : isRoomsRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <RoomsSkeleton />
          </div>
        ) : isPlanBillingRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <PlanBillingSkeleton />
          </div>
        ) : isAccountSessionsRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <AccountSessionsSkeleton />
          </div>
        ) : isSessionsRoute ? (
          <div className="min-h-[60vh] p-4 sm:p-6 lg:p-8">
            <SessionsSkeleton />
          </div>
        ) : (
          <div className="min-h-[60vh] animate-pulse space-y-8 p-4 sm:p-6 lg:p-8">
            <div className="space-y-3">
              <div className="h-4 w-36 rounded bg-muted" />
              <div className="h-8 w-64 max-w-full rounded bg-muted" />
              <div className="h-4 w-96 max-w-full rounded bg-muted" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div
                  key={index}
                  className="space-y-4 rounded-2xl border border-border bg-card p-5"
                >
                  <div className="h-4 w-24 rounded bg-muted" />
                  <div className="h-7 w-32 rounded bg-muted" />
                  <div className="h-3 w-40 max-w-full rounded bg-muted" />
                </div>
              ))}
            </div>

            <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
              <div className="h-5 w-48 rounded bg-muted" />
              <div className="h-4 w-72 max-w-full rounded bg-muted" />

              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 6 }, (_, index) => (
                  <div key={index} className="h-8 w-28 rounded-lg bg-muted" />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
