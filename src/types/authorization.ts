import type { Permission, Role } from "@/lib/authorization/permissions";

export interface AuthorizationUser {
  id: string;
  name: string;
  email: string | null;
}

export interface AuthorizationOrganization {
  id: string;
  name: string;
}

export interface AuthorizationSession {
  user: AuthorizationUser;
  role: Role;
  permissions: Permission[];
  organization: AuthorizationOrganization | null;
}

export interface PermissionCheckOptions {
  mode?: "all" | "any";
}
