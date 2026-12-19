"use client";

import { useState } from "react";

import { VirtualAccessLinkDialog } from "@/features/virtual-office/components/virtual-access-link-dialog";
import { VirtualOfficeHeader } from "@/features/virtual-office/components/virtual-office-header";
import { VirtualOfficeStage } from "@/features/virtual-office/components/virtual-office-stage";

import type { AccessLink } from "@/features/access-links/data/access-links-mock";
import {
  ACCESS_LINK_STORAGE_KEY,
  getInitialAccessLinks,
} from "@/features/access-links/data/access-links-mock";

import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS } from "@/lib/authorization/permissions";
import { useAppSelector } from "@/stores/hooks";

export function VirtualOfficePage() {
  const [isAccessLinkDialogOpen, setIsAccessLinkDialogOpen] = useState(false);

  const [notice, setNotice] = useState<string | null>(null);

  const { hasPermission } = usePermissions();

  const canManageAccessLinks = hasPermission(PERMISSIONS.LINKS_MANAGE);

  const authUser = useAppSelector((state) => state.auth.user);

  const authorizationUser = useAppSelector(
    (state) => state.authorization.session?.user,
  );

  const user = authUser ?? authorizationUser ?? null;

  const displayName = user?.name?.trim() || "Cirvo member";

  const initials = getInitials(displayName);

  function handleCreateAccessLink(link: AccessLink) {
    try {
      const saved = window.localStorage.getItem(ACCESS_LINK_STORAGE_KEY);

      let currentLinks = getInitialAccessLinks();

      if (saved) {
        const parsed: unknown = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          currentLinks = parsed as AccessLink[];
        }
      }

      const updatedLinks = [
        link,
        ...currentLinks.filter((item) => item.id !== link.id),
      ];

      window.localStorage.setItem(
        ACCESS_LINK_STORAGE_KEY,
        JSON.stringify(updatedLinks),
      );

      setNotice(`Access link created for ${link.destination}.`);
    } catch {
      setNotice(
        "The link was created for this session, but browser storage is unavailable.",
      );
    }

    setIsAccessLinkDialogOpen(false);
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <VirtualOfficeHeader
        onInvite={
          canManageAccessLinks
            ? () => {
                setNotice(null);
                setIsAccessLinkDialogOpen(true);
              }
            : undefined
        }
      />

      <VirtualOfficeStage
        currentUserInitials={initials}
        currentUserName={displayName}
      />

      {notice ? (
        <div
          role="status"
          className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground"
        >
          {notice}
        </div>
      ) : null}

      {canManageAccessLinks ? (
        <VirtualAccessLinkDialog
          open={isAccessLinkDialogOpen}
          onOpenChange={setIsAccessLinkDialogOpen}
          onCreate={handleCreateAccessLink}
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
