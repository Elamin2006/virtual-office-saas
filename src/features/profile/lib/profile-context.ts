import { buildAuthorizationSession } from "@/features/auth/lib/authorization";
import {
  MEMBERSHIP_STATUS_LABELS,
  ORG_ROLE_LABELS,
  isActiveMembership,
  selectActiveMembership,
} from "@/features/auth/lib/membership";
import type {
  AuthMembership,
  AuthOrganization,
  AuthUser,
  MembershipStatus,
  OrgRole,
} from "@/features/auth/types/auth";
import type { Permission, Role } from "@/lib/authorization/permissions";
import type { AuthorizationSession } from "@/types/authorization";

export interface ProfileContext {
  user: AuthUser;
  isPlatformAdmin: boolean;
  activeMemberships: AuthMembership[];
  activeMembership: AuthMembership | null;
  organization: AuthOrganization | null;
  organizationRole: OrgRole | null;
  organizationRoleLabel: string | null;
  membershipStatus: MembershipStatus | null;
  membershipStatusLabel: string | null;
  roleLabel: string;
  authorizationRole: Role | null;
  permissions: Permission[];
  authorizationSession: AuthorizationSession | null;
}

/**
 * Derives the current profile and organization context from the server
 * `/me` response. This is presentation context only; backend authorization
 * remains authoritative.
 */
export function deriveProfileContext(user: AuthUser): ProfileContext {
  const memberships = user.memberships ?? [];
  const activeMemberships = memberships.filter(isActiveMembership);
  const activeMembership = selectActiveMembership(memberships);
  const organizationRole = activeMembership?.role ?? null;
  const membershipStatus = activeMembership?.status ?? null;
  const authorizationSession = buildAuthorizationSession(user);
  const organizationRoleLabel = organizationRole
    ? ORG_ROLE_LABELS[organizationRole]
    : null;

  return {
    user,
    isPlatformAdmin: user.is_platform_admin,
    activeMemberships,
    activeMembership,
    organization: activeMembership?.organization ?? null,
    organizationRole,
    organizationRoleLabel,
    membershipStatus,
    membershipStatusLabel: membershipStatus
      ? MEMBERSHIP_STATUS_LABELS[membershipStatus]
      : null,
    roleLabel: user.is_platform_admin
      ? "Platform admin"
      : (organizationRoleLabel ?? "Member"),
    authorizationRole: authorizationSession?.role ?? null,
    permissions: authorizationSession?.permissions ?? [],
    authorizationSession,
  };
}
