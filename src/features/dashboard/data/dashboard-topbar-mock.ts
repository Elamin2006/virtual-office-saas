import { ROLES, type Role } from "@/lib/authorization/permissions";
import type { DashboardTopbarSessionStatus } from "@/features/dashboard/components/dashboard-topbar";

/**
 * UI-only demonstration data for the dashboard topbar.
 *
 * The session chip and the notification count are static values that mirror the
 * reference design. Replace them with schedule and notification data from the
 * backend once those endpoints exist. No request is performed in this file.
 */
const MOCK_SESSION_STATUS_BY_ROLE: Partial<
  Record<Role, DashboardTopbarSessionStatus>
> = {
  [ROLES.SENIOR_MENTOR]: {
    label: "Your session · 6:00 PM",
    tone: "upcoming",
  },
  [ROLES.STUDENT_MEMBER]: {
    label: "Session starts in 12 min",
    tone: "starting",
  },
};

const MOCK_UNREAD_NOTIFICATIONS_BY_ROLE: Record<Role, number> = {
  [ROLES.PLATFORM_SUPER_ADMIN]: 0,
  [ROLES.ORGANIZATION_ADMIN]: 0,
  [ROLES.SENIOR_MENTOR]: 0,
  [ROLES.STUDENT_MEMBER]: 1,
  [ROLES.GUEST]: 0,
};

export function getDashboardTopbarSessionStatus(
  role: Role | null,
): DashboardTopbarSessionStatus | null {
  if (!role) {
    return null;
  }

  return MOCK_SESSION_STATUS_BY_ROLE[role] ?? null;
}

export function getDashboardTopbarUnreadNotifications(
  role: Role | null,
): number {
  if (!role) {
    return 0;
  }

  return MOCK_UNREAD_NOTIFICATIONS_BY_ROLE[role];
}
