import type {
  AuthMembership,
  MembershipStatus,
  OrgRole,
} from "@/features/auth/types/auth";

export const ORG_ROLE_PRIORITY: readonly OrgRole[] = [
  "admin",
  "mentor",
  "student",
];

export const ORG_ROLE_LABELS: Record<OrgRole, string> = {
  admin: "Admin",
  mentor: "Mentor",
  student: "Student",
};

export const MEMBERSHIP_STATUS_LABELS: Record<MembershipStatus, string> = {
  invited: "Invited",
  active: "Active",
  suspended: "Suspended",
  deactivated: "Deactivated",
};

export function isActiveMembership(membership: AuthMembership): boolean {
  return membership.status === "active";
}

/**
 * Selects the organization context for UI presentation.
 *
 * Only active memberships are eligible. When a user has multiple active
 * memberships, admin > mentor > student priority is applied with a stable
 * fallback to the API order. The backend remains authoritative for access.
 */
export function selectActiveMembership(
  memberships: readonly AuthMembership[],
): AuthMembership | null {
  const activeMemberships = memberships.filter(isActiveMembership);

  for (const role of ORG_ROLE_PRIORITY) {
    const match = activeMemberships.find(
      (membership) => membership.role === role,
    );

    if (match) {
      return match;
    }
  }

  return activeMemberships[0] ?? null;
}
