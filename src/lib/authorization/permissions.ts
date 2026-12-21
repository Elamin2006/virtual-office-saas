export const ROLES = {
  PLATFORM_SUPER_ADMIN: "platform_super_admin",
  ORGANIZATION_ADMIN: "organization_admin",
  SENIOR_MENTOR: "senior_mentor",
  STUDENT_MEMBER: "student_member",
  GUEST: "guest",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const ROLE_LABELS: Record<Role, string> = {
  [ROLES.PLATFORM_SUPER_ADMIN]: "Platform Super Admin",
  [ROLES.ORGANIZATION_ADMIN]: "Organization Admin",
  [ROLES.SENIOR_MENTOR]: "Senior / Mentor",
  [ROLES.STUDENT_MEMBER]: "Student / Member",
  [ROLES.GUEST]: "Guest",
};

export const PERMISSIONS = {
  DASHBOARD_VIEW: "dashboard.view",

  PLATFORM_MANAGE: "platform.manage",
  PLATFORM_ORGANIZATIONS_VIEW: "platform.organizations.view",
  PLATFORM_ORGANIZATIONS_MANAGE: "platform.organizations.manage",
  PLATFORM_PLANS_MANAGE: "platform.plans.manage",
  PLATFORM_SETTINGS_MANAGE: "platform.settings.manage",
  PLATFORM_HEALTH_VIEW: "platform.health.view",
  PLATFORM_SUPPORT_ACCESS: "platform.support.access",

  MEMBERS_VIEW: "members.view",
  MEMBERS_MANAGE: "members.manage",

  SCHEDULES_VIEW_OWN: "schedules.view.own",
  SCHEDULES_MANAGE: "schedules.manage",

  WORKSPACES_VIEW: "workspaces.view",
  WORKSPACES_MANAGE: "workspaces.manage",

  ROOMS_JOIN: "rooms.join",
  ROOMS_MANAGE: "rooms.manage",

  REPORTS_VIEW: "reports.view",

  ATTENDANCE_VIEW_OWN: "attendance.view.own",
  ATTENDANCE_VIEW_ORGANIZATION: "attendance.view.organization",
  ATTENDANCE_VIEW_STUDENTS: "attendance.view.students",
  ATTENDANCE_CORRECT: "attendance.correct",

  AUDIT_LOG_VIEW: "audit-log.view",
  BILLING_VIEW: "billing.view",

  DRIVE_MANAGE: "drive.manage",

  POLICIES_MANAGE: "policies.manage",
  LINKS_MANAGE: "links.manage",

  SESSIONS_JOIN: "sessions.join",
  SESSIONS_COMMUNICATE: "sessions.communicate",
  SESSIONS_RECORD: "sessions.record",

  GUEST_SPACE_JOIN: "guest.space.join",
  GUEST_FEATURES_USE: "guest.features.use",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ALL_PERMISSIONS = Object.values(PERMISSIONS) as Permission[];

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [ROLES.PLATFORM_SUPER_ADMIN]: [
    PERMISSIONS.DASHBOARD_VIEW,

    PERMISSIONS.PLATFORM_MANAGE,
    PERMISSIONS.PLATFORM_ORGANIZATIONS_VIEW,
    PERMISSIONS.PLATFORM_ORGANIZATIONS_MANAGE,
    PERMISSIONS.PLATFORM_PLANS_MANAGE,
    PERMISSIONS.PLATFORM_SETTINGS_MANAGE,
    PERMISSIONS.PLATFORM_HEALTH_VIEW,
    PERMISSIONS.PLATFORM_SUPPORT_ACCESS,

    PERMISSIONS.AUDIT_LOG_VIEW,
    PERMISSIONS.BILLING_VIEW,
  ],

  [ROLES.ORGANIZATION_ADMIN]: [
    PERMISSIONS.DASHBOARD_VIEW,

    PERMISSIONS.MEMBERS_VIEW,
    PERMISSIONS.MEMBERS_MANAGE,

    PERMISSIONS.SCHEDULES_VIEW_OWN,
    PERMISSIONS.SCHEDULES_MANAGE,

    PERMISSIONS.WORKSPACES_VIEW,
    PERMISSIONS.WORKSPACES_MANAGE,

    PERMISSIONS.ROOMS_JOIN,
    PERMISSIONS.ROOMS_MANAGE,

    PERMISSIONS.REPORTS_VIEW,

    PERMISSIONS.ATTENDANCE_VIEW_OWN,
    PERMISSIONS.ATTENDANCE_VIEW_ORGANIZATION,
    PERMISSIONS.ATTENDANCE_VIEW_STUDENTS,
    PERMISSIONS.ATTENDANCE_CORRECT,

    PERMISSIONS.AUDIT_LOG_VIEW,
    PERMISSIONS.BILLING_VIEW,

    PERMISSIONS.DRIVE_MANAGE,

    PERMISSIONS.POLICIES_MANAGE,
    PERMISSIONS.LINKS_MANAGE,

    PERMISSIONS.SESSIONS_JOIN,
    PERMISSIONS.SESSIONS_COMMUNICATE,
    PERMISSIONS.SESSIONS_RECORD,
  ],

  [ROLES.SENIOR_MENTOR]: [
    PERMISSIONS.DASHBOARD_VIEW,

    PERMISSIONS.SCHEDULES_VIEW_OWN,
    PERMISSIONS.WORKSPACES_VIEW,

    PERMISSIONS.ROOMS_JOIN,

    PERMISSIONS.SESSIONS_JOIN,
    PERMISSIONS.SESSIONS_COMMUNICATE,

    PERMISSIONS.ATTENDANCE_VIEW_OWN,
    PERMISSIONS.ATTENDANCE_VIEW_STUDENTS,
  ],

  [ROLES.STUDENT_MEMBER]: [
    PERMISSIONS.DASHBOARD_VIEW,

    PERMISSIONS.SCHEDULES_VIEW_OWN,
    PERMISSIONS.WORKSPACES_VIEW,

    PERMISSIONS.ROOMS_JOIN,

    PERMISSIONS.SESSIONS_JOIN,
    PERMISSIONS.SESSIONS_COMMUNICATE,

    PERMISSIONS.ATTENDANCE_VIEW_OWN,
  ],

  [ROLES.GUEST]: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.GUEST_SPACE_JOIN,
    PERMISSIONS.GUEST_FEATURES_USE,
  ],
};


export function getPermissionsForRole(role: Role): Permission[] {
  return [...ROLE_PERMISSIONS[role]];
}

/**
 * Kept for the isolated authorization demo, which still uses the local mock
 * session. Real authentication maps its role through getPermissionsForRole.
 */
export function getMockPermissionsForRole(role: Role): Permission[] {
  return getPermissionsForRole(role);
}

export function isRole(value: unknown): value is Role {
  return (
    typeof value === "string" && Object.values(ROLES).includes(value as Role)
  );
}

export function isPermission(value: unknown): value is Permission {
  return (
    typeof value === "string" && ALL_PERMISSIONS.includes(value as Permission)
  );
}

export function getRoleLabel(role: Role): string {
  return ROLE_LABELS[role];
}
