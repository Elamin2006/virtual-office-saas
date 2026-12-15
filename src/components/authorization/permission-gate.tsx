import type { ReactNode } from "react";

import { usePermissions } from "@/hooks/use-permissions";
import type { Permission } from "@/lib/authorization/permissions";

interface PermissionGateProps {
  permission?: Permission;
  permissions?: Permission[];
  mode?: "all" | "any";
  fallback?: ReactNode;
  children: ReactNode;
}

export function PermissionGate({
  permission,
  permissions = [],
  mode = "all",
  fallback = null,
  children,
}: PermissionGateProps) {
  const { hasAllPermissions, hasAnyPermission } = usePermissions();

  const requiredPermissions = permission
    ? [permission, ...permissions]
    : permissions;

  if (requiredPermissions.length === 0) {
    return <>{children}</>;
  }

  const allowed =
    mode === "all"
      ? hasAllPermissions(requiredPermissions)
      : hasAnyPermission(requiredPermissions);

  return allowed ? <>{children}</> : <>{fallback}</>;
}
