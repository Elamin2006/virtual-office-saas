"use client";

import { AccessDenied } from "@/components/authorization/access-denied";
import { usePermissions } from "@/hooks/use-permissions";
import type { Permission } from "@/lib/authorization/permissions";
import AuthorizationSectionPage from "@/features/authorization/pages/authorization-section-page";

interface DashboardPermissionPageProps {
  section: string;
  permission: Permission;
}

export function DashboardPermissionPage({
  section,
  permission,
}: DashboardPermissionPageProps) {
  const { session, hasPermission } = usePermissions();

  if (!session || !hasPermission(permission)) {
    return <AccessDenied />;
  }

  return <AuthorizationSectionPage section={section} />;
}
