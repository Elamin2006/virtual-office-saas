import { useCallback, useMemo } from "react";

import type { Permission, Role } from "@/lib/authorization/permissions";
import { useAppSelector } from "@/stores/hooks";

export function usePermissions() {
  const session = useAppSelector((state) => state.authorization.session);

  const permissions = useMemo(
    () => new Set<Permission>(session?.permissions ?? []),
    [session?.permissions],
  );

  const hasPermission = useCallback(
    (permission: Permission): boolean => {
      return permissions.has(permission);
    },
    [permissions],
  );

  const hasAllPermissions = useCallback(
    (requiredPermissions: Permission[]): boolean => {
      return requiredPermissions.every((permission) =>
        permissions.has(permission),
      );
    },
    [permissions],
  );

  const hasAnyPermission = useCallback(
    (requiredPermissions: Permission[]): boolean => {
      return requiredPermissions.some((permission) =>
        permissions.has(permission),
      );
    },
    [permissions],
  );

  const hasRole = useCallback(
    (role: Role): boolean => {
      return session?.role === role;
    },
    [session?.role],
  );

  return {
    session,
    role: session?.role ?? null,
    permissions: session?.permissions ?? [],
    hasPermission,
    hasAllPermissions,
    hasAnyPermission,
    hasRole,
  };
}
