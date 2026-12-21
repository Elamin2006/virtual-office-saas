import {
  getPermissionsForRole,
  ROLES,
  type Role,
} from "@/lib/authorization/permissions";
import type { AuthorizationSession } from "@/types/authorization";
import type { AuthUser, OrgRole } from "@/features/auth/types/auth";

const ROLE_BY_MEMBERSHIP_ROLE: Record<OrgRole, Role> = {
  admin: ROLES.ORGANIZATION_ADMIN,
  mentor: ROLES.SENIOR_MENTOR,
  student: ROLES.STUDENT_MEMBER,
};

const MEMBERSHIP_ROLE_PRIORITY: readonly OrgRole[] = [
  "admin",
  "mentor",
  "student",
];

/**
 * Maps the authenticated backend user to the existing UI authorization model.
 * This only controls presentation; the server remains authoritative.
 */
export function buildAuthorizationSession(
  user: AuthUser,
): AuthorizationSession | null {
  if (user.is_platform_admin) {
    return {
      user,
      role: ROLES.PLATFORM_SUPER_ADMIN,
      permissions: getPermissionsForRole(ROLES.PLATFORM_SUPER_ADMIN),
      organization: null,
    };
  }

  const activeMemberships = user.memberships.filter(
    (membership) => membership.status === "active",
  );

  const membership = MEMBERSHIP_ROLE_PRIORITY.map((role) =>
    activeMemberships.find((item) => item.role === role),
  ).find((item) => item !== undefined);

  if (!membership) {
    return null;
  }

  const role = ROLE_BY_MEMBERSHIP_ROLE[membership.role];

  return {
    user,
    role,
    permissions: getPermissionsForRole(role),
    organization: {
      id: membership.organization.id,
      name: membership.organization.name,
    },
  };
}
