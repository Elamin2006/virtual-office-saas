"use client";

import { useState } from "react";

import { VirtualOfficeAccessLinkDialog } from "@/features/virtual-office/components/virtual-office-access-link-dialog";
import { VirtualOfficeHeader } from "@/features/virtual-office/components/virtual-office-header";
import { VirtualOfficeStage } from "@/features/virtual-office/components/virtual-office-stage";
import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS } from "@/lib/authorization/permissions";
import { useAppSelector } from "@/stores/hooks";

export function VirtualOfficePage() {
  const [isAccessLinkDialogOpen, setIsAccessLinkDialogOpen] = useState(false);

  const { hasPermission } = usePermissions();

  const canManageAccessLinks = hasPermission(PERMISSIONS.LINKS_MANAGE);

  const authUser = useAppSelector((state) => state.auth.user);

  const authorizationUser = useAppSelector(
    (state) => state.authorization.session?.user,
  );

  const user = authUser ?? authorizationUser ?? null;

  const displayName = user?.name?.trim() || "Cirvo member";

  const initials = getInitials(displayName);

  return (
    <div className="flex w-full flex-col gap-5">
      <VirtualOfficeHeader
        onInvite={
          canManageAccessLinks
            ? () => setIsAccessLinkDialogOpen(true)
            : undefined
        }
      />

      <VirtualOfficeStage
        currentUserInitials={initials}
        currentUserName={displayName}
      />

      {canManageAccessLinks ? (
        <VirtualOfficeAccessLinkDialog
          open={isAccessLinkDialogOpen}
          onOpenChange={setIsAccessLinkDialogOpen}
        />
      ) : null}
    </div>
  );
}

function getInitials(name: string): string {
  const nameParts = name.trim().split(/\s+/).filter(Boolean);

  if (nameParts.length === 0) {
    return "CU";
  }

  if (nameParts.length === 1) {
    return nameParts[0].slice(0, 2).toUpperCase();
  }

  const firstInitial = nameParts[0].charAt(0);

  const lastInitial = nameParts[nameParts.length - 1].charAt(0);

  return `${firstInitial}${lastInitial}`.toUpperCase();
}
