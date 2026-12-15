import type { AuthUser } from "@/stores/slices/auth-slice";
import type { Permission, Role } from "@/lib/authorization/permissions";

export interface AuthorizationOrganization {
  id: string;
  name: string;
}

export interface AuthorizationSession {
  user: AuthUser;
  role: Role;
  permissions: Permission[];
  organization: AuthorizationOrganization | null;
}

export interface PermissionCheckOptions {
  mode?: "all" | "any";
}
