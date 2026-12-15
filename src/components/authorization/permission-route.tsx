import type { ReactNode } from "react";
import { Outlet } from "react-router-dom";

import { AccessDenied } from "@/components/authorization/access-denied";
import type { Permission } from "@/lib/authorization/permissions";
import { usePermissions } from "@/hooks/use-permissions";

interface PermissionRouteProps {
  permission: Permission;
  children?: ReactNode;
}

export function PermissionRoute({
  permission,
  children,
}: PermissionRouteProps) {
  const { session, hasPermission } = usePermissions();

  if (!session || !hasPermission(permission)) {
    return <AccessDenied />;
  }

  return children ? <>{children}</> : <Outlet />;
}
