"use client";

import { AccessDenied } from "@/components/authorization/access-denied";

import AuthorizationSectionPage from "@/features/authorization/pages/authorization-section-page";

import { usePermissions } from "@/hooks/use-permissions";

import { ROLES, type Permission } from "@/lib/authorization/permissions";

interface DashboardPermissionPageProps {
  section: string;
  permission: Permission | Permission[];
}

export function DashboardPermissionPage({
  section,
  permission,
}: DashboardPermissionPageProps) {
  const { session, hasPermission, hasAnyPermission } = usePermissions();

  const isPlatformSuperAdmin = session?.role === ROLES.PLATFORM_SUPER_ADMIN;

  const hasAccess = Array.isArray(permission)
    ? hasAnyPermission(permission)
    : hasPermission(permission);

  if (!session || (!isPlatformSuperAdmin && !hasAccess)) {
    return <AccessDenied />;
  }

  return <AuthorizationSectionPage section={section} />;
}
