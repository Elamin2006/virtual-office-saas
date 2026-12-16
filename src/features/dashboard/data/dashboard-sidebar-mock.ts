import { ROLES, type Role } from "@/lib/authorization/permissions";

/**
 * UI-only role variants for the dashboard sidebar.
 */
export type DashboardSidebarVariant = "admin" | "mentor" | "student" | "guest";

export type DashboardSidebarBadgeKey =
  | "messages"
  | "todaysAttendance"
  | "studentAttendance";

export const DASHBOARD_SIDEBAR_WORKSPACE = {
  name: "Mentorship HQ",
  timezone: "Asia/Riyadh",
} as const;

/**
 * Demonstration data only.
 *
 * This does not represent an actual Google Drive connection.
 */
export const DASHBOARD_SIDEBAR_DRIVE_CONNECTION = {
  label: "Google Drive connected · demo",
} as const;

const SIDEBAR_VARIANT_BY_ROLE: Record<Role, DashboardSidebarVariant> = {
  [ROLES.PLATFORM_SUPER_ADMIN]: "admin",
  [ROLES.ORGANIZATION_ADMIN]: "admin",
  [ROLES.SENIOR_MENTOR]: "mentor",
  [ROLES.STUDENT_MEMBER]: "student",
  [ROLES.GUEST]: "guest",
};

const SIDEBAR_ROLE_LABELS: Record<DashboardSidebarVariant, string> = {
  admin: "Admin",
  mentor: "Mentor",
  student: "Student",
  guest: "Guest",
};

/**
 * Static demonstration counts.
 *
 * Replace these values when real notification data becomes available.
 */
const SIDEBAR_BADGE_COUNTS: Record<
  DashboardSidebarVariant,
  Partial<Record<DashboardSidebarBadgeKey, number>>
> = {
  admin: {
    messages: 3,
    todaysAttendance: 4,
  },

  mentor: {
    messages: 2,
    studentAttendance: 2,
  },

  student: {
    messages: 1,
  },

  guest: {},
};

export function getDashboardSidebarVariant(
  role: Role | null,
): DashboardSidebarVariant {
  if (!role) {
    return "guest";
  }

  return SIDEBAR_VARIANT_BY_ROLE[role];
}

export function getDashboardSidebarRoleLabel(role: Role | null): string {
  if (!role) {
    return "Member";
  }

  return SIDEBAR_ROLE_LABELS[SIDEBAR_VARIANT_BY_ROLE[role]];
}

export function getDashboardSidebarBadgeCount(
  variant: DashboardSidebarVariant,
  badgeKey: DashboardSidebarBadgeKey,
): number {
  return SIDEBAR_BADGE_COUNTS[variant][badgeKey] ?? 0;
}

export function getDashboardSidebarDriveDescription(
  workspaceName: string,
): string {
  return `Demonstration status only. Google Drive is not connected to ${workspaceName}.`;
}
