"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Building2, ChevronRight, LogOut, PanelLeft, X } from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import logoMark from "@/assets/images/Mark.png";

import {
  DASHBOARD_SIDEBAR_DRIVE_CONNECTION,
  getDashboardSidebarDriveDescription,
  type DashboardSidebarBadgeKey,
} from "@/features/dashboard/data/dashboard-sidebar-mock";

import type {
  DashboardSidebarNavItem,
  DashboardSidebarNavSection,
} from "@/features/dashboard/hooks/use-dashboard-navigation";

import { useDashboardNavigation } from "@/features/dashboard/hooks/use-dashboard-navigation";
import { useProfileIdentity } from "@/features/profile/hooks/use-profile-identity";
import { ROLES } from "@/lib/authorization/permissions";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { logout as logoutRequest } from "@/features/auth/action/auth-actions";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { useAppDispatch, useAppSelector } from "@/stores/hooks";
import { logout } from "@/stores/slices/auth-slice";
import {
  clearAuthorizationSession,
  clearDemoAuthorizationSession,
} from "@/stores/slices/authorization-slice";

import { PATHS } from "@/lib/paths";
import { cn } from "@/lib/utils";

export interface DashboardSidebarProps {
  className?: string;
}

const MOBILE_DRAWER_ID = "dashboard-mobile-sidebar";

const BRAND_SURFACE_CLASSES =
  "bg-[var(--action-primary-default)]/20 text-[var(--action-primary-default)] dark:bg-violet-500/20 dark:text-violet-200";

const ACTIVE_ITEM_CLASSES =
  "bg-[var(--form-focus-shadow)] text-[var(--action-primary-default)] dark:bg-violet-500/20 dark:text-violet-200";

const INACTIVE_ITEM_CLASSES =
  "text-[var(--text-disabled,#838996)] hover:bg-muted hover:text-foreground dark:text-muted-foreground";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

export function DashboardSidebar({ className }: DashboardSidebarProps) {
  const dispatch = useAppDispatch();

  const router = useRouter();

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const { roleLabel, visibleSections, isActive, getBadgeCount } =
    useDashboardNavigation();

  const {
    displayName: identityDisplayName,
    organizationName,
    profile,
    roleLabel: profileRoleLabel,
  } = useProfileIdentity();

  const authorizationSource = useAppSelector(
    (state) => state.authorization.source,
  );

  const authorizationRole = useAppSelector(
    (state) => state.authorization.session?.role ?? null,
  );

  const queryClient = useQueryClient();

  const logoutMutation = useMutation({
    mutationFn: logoutRequest,
  });

  const displayName = identityDisplayName;

  const initials = getInitials(displayName);

  const resolvedRoleLabel = profileRoleLabel ?? roleLabel;

  const isPlatformAdmin =
    Boolean(profile?.isPlatformAdmin) ||
    authorizationRole === ROLES.PLATFORM_SUPER_ADMIN;

  const organizationTimezone = profile?.organization?.timezone ?? null;

  function handleLogout() {
    setIsMobileOpen(false);

    if (authorizationSource === "demo") {
      dispatch(clearDemoAuthorizationSession());
      router.replace(PATHS.authorizationDemo);
      return;
    }

    if (logoutMutation.isPending) {
      return;
    }

    logoutMutation.mutate(undefined, {
      onSettled: () => {
        queryClient.setQueryData(authQueryKeys.me, null);
        queryClient.removeQueries({ queryKey: authQueryKeys.sessions });
        dispatch(logout());
        dispatch(clearAuthorizationSession());
        router.replace(PATHS.login);
      },
    });
  }

  function closeMobileSidebar() {
    setIsMobileOpen(false);
  }

  function renderPanel(onClose?: () => void) {
    return (
      <div
        className={cn(
          "flex flex-1 flex-col",
          onClose && "overflow-y-auto",
        )}
      >
        <SidebarBrand onClose={onClose} />

        <WorkspaceSwitcher
          organizationName={organizationName}
          timezone={organizationTimezone}
          roleLabel={resolvedRoleLabel}
          isPlatformAdmin={isPlatformAdmin}
          onNavigate={onClose}
        />

        <nav aria-label="Main navigation" className="flex-1 px-4 pb-2">
          {visibleSections.map((section, index) => (
            <SidebarNavSectionBlock
              key={section.id}
              section={section}
              isActive={isActive}
              getBadgeCount={getBadgeCount}
              className={index === 0 ? undefined : "mt-3"}
              onNavigate={onClose}
            />
          ))}
        </nav>

        <div className="mt-auto space-y-5 pt-4 pb-7">
          <DriveConnectionCard
            workspaceName={organizationName ?? "your organization"}
          />

          <SidebarUserFooter
            displayName={displayName}
            initials={initials}
            roleLabel={resolvedRoleLabel}
            onLogout={handleLogout}
          />
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Mobile header */}

      <header
        className={cn(
          "sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card px-4 py-3 lg:hidden",
          className,
        )}
      >
        <Link
          href={PATHS.dashboard}
          aria-label="Cirvo dashboard"
          className={cn(
            "flex items-center gap-2.5 rounded-md",
            FOCUS_RING_CLASSES,
          )}
        >
          <Image
            src={logoMark}
            alt=""
            aria-hidden="true"
            width={28}
            height={28}
            priority
            className="size-7 shrink-0 object-contain"
          />

          <span className="text-heading-20 font-bold lowercase tracking-tight">
            cirvo
          </span>
        </Link>

        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger
            aria-label="Open navigation menu"
            aria-controls={MOBILE_DRAWER_ID}
            aria-expanded={isMobileOpen}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted",
              FOCUS_RING_CLASSES,
            )}
          >
            <PanelLeft aria-hidden="true" className="size-5" />
          </SheetTrigger>

          <SheetContent
            id={MOBILE_DRAWER_ID}
            side="left"
            className="flex flex-col"
          >
            <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>

            <SheetDescription className="sr-only">
              Navigate through your Cirvo dashboard.
            </SheetDescription>

            {renderPanel(closeMobileSidebar)}
          </SheetContent>
        </Sheet>
      </header>

      {/* Desktop sidebar */}

      <aside
        className={cn(
          "hidden border-e border-border bg-card lg:flex lg:min-h-dvh lg:flex-col lg:self-start lg:[@media(min-height:1200px)]:sticky lg:[@media(min-height:1200px)]:top-0 lg:[@media(min-height:1200px)]:h-dvh",
          className,
        )}
      >
        {renderPanel()}
      </aside>
    </>
  );
}

interface SidebarBrandProps {
  onClose?: () => void;
}

function SidebarBrand({ onClose }: SidebarBrandProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between pt-7 pb-6",
        onClose ? "ps-6 pe-3" : "ps-7 pe-6",
      )}
    >
      <Link
        href={PATHS.dashboard}
        aria-label="Cirvo dashboard"
        onClick={onClose}
        className={cn("flex items-center gap-2 rounded-md", FOCUS_RING_CLASSES)}
      >
        <Image
          src={logoMark}
          alt=""
          aria-hidden="true"
          width={36}
          height={36}
          priority
          className="size-9 shrink-0 object-contain"
        />

        <span className="text-heading-24 font-bold lowercase tracking-tight text-foreground">
          cirvo
        </span>
      </Link>

      {onClose && (
        <SheetClose
          aria-label="Close navigation menu"
          autoFocus
          className={cn(
            "inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
            FOCUS_RING_CLASSES,
          )}
        >
          <X aria-hidden="true" className="size-5" />
        </SheetClose>
      )}
    </div>
  );
}

interface WorkspaceSwitcherProps {
  organizationName: string | null;
  timezone: string | null;
  roleLabel: string;
  isPlatformAdmin: boolean;
  onNavigate?: () => void;
}

function WorkspaceSwitcher({
  organizationName,
  timezone,
  roleLabel,
  isPlatformAdmin,
  onNavigate,
}: WorkspaceSwitcherProps) {
  const isPlatformAdminWithoutOrganization =
    !organizationName && isPlatformAdmin;

  const workspaceName =
    organizationName ??
    (isPlatformAdminWithoutOrganization
      ? "Platform administration"
      : "No active organization");

  const workspaceMeta =
    organizationName && timezone ? `${roleLabel} · ${timezone}` : roleLabel;

  const workspaceInitial = organizationName?.trim().charAt(0).toUpperCase();

  return (
    <Link
      href={`${PATHS.dashboard}/profile`}
      onClick={onNavigate}
      aria-label="View profile and organization"
      className={cn(
        "mx-4 mb-3.5 flex items-center gap-2.5 rounded-xl border border-gray-300 bg-card px-3 py-2.5 transition-colors hover:bg-muted/60 dark:border-border",
        FOCUS_RING_CLASSES,
      )}
    >
      <span
        aria-hidden="true"
        className="body-sm-medium flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--form-focus-shadow)] text-[var(--action-primary-default)] dark:bg-violet-500/20 dark:text-violet-200"
      >
        {workspaceInitial ? (
          workspaceInitial
        ) : (
          <Building2 className="size-4" />
        )}
      </span>

      <div className="min-w-0 flex-1">
        <p className="body-sm-medium truncate font-semibold text-foreground">
          {workspaceName}
        </p>

        <p className="body-xs-regular truncate text-muted-foreground">
          {workspaceMeta}
        </p>
      </div>

      <ChevronRight
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground"
      />
    </Link>
  );
}

interface SidebarNavSectionBlockProps {
  section: DashboardSidebarNavSection;
  isActive: (item: DashboardSidebarNavItem) => boolean;
  getBadgeCount: (key: DashboardSidebarBadgeKey) => number;
  className?: string;
  onNavigate?: () => void;
}

function SidebarNavSectionBlock({
  section,
  isActive,
  getBadgeCount,
  className,
  onNavigate,
}: SidebarNavSectionBlockProps) {
  return (
    <div className={className}>
      {section.label && (
        <p className="body-xs-medium px-3.5 pb-3 font-semibold text-foreground">
          {section.label}
        </p>
      )}

      <ul className="flex flex-col gap-3">
        {section.items.map((item) => {
          const Icon = item.icon;

          const active = isActive(item);

          const badgeCount = item.badgeKey ? getBadgeCount(item.badgeKey) : 0;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex min-h-[42px] items-center gap-3 rounded-lg px-3 transition-colors",
                  "body-md-medium leading-[22px]!",
                  FOCUS_RING_CLASSES,
                  active ? ACTIVE_ITEM_CLASSES : INACTIVE_ITEM_CLASSES,
                )}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 start-0 h-5 w-[3px] -translate-y-1/2 rounded-full bg-[var(--action-primary-default)] dark:bg-violet-300"
                  />
                )}

                <Icon
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className={cn(
                    "size-5 shrink-0",
                    active
                      ? undefined
                      : "text-[var(--text-disabled,#838996)] group-hover:text-foreground dark:text-muted-foreground",
                  )}
                />

                <span className="min-w-0 flex-1">{item.label}</span>

                {badgeCount > 0 && (
                  <span className="body-xs-medium inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-muted px-1.5 text-amber-700 dark:bg-amber-500/15 dark:text-amber-200">
                    {badgeCount}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface DriveConnectionCardProps {
  workspaceName: string;
}

function DriveConnectionCard({ workspaceName }: DriveConnectionCardProps) {
  return (
    <div className="mx-4 rounded-2xl border border-gray-300 bg-muted p-4 dark:border-border dark:bg-muted/60">
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="size-2 shrink-0 rounded-full bg-emerald-600"
        />

        <p className="body-sm-medium font-semibold text-foreground">
          {DASHBOARD_SIDEBAR_DRIVE_CONNECTION.label}
        </p>
      </div>

      <p className="body-xs-regular mt-1.5 text-muted-foreground">
        {getDashboardSidebarDriveDescription(workspaceName)}
      </p>
    </div>
  );
}

interface SidebarUserFooterProps {
  displayName: string;
  initials: string;
  roleLabel: string;
  onLogout: () => void;
}

function SidebarUserFooter({
  displayName,
  initials,
  roleLabel,
  onLogout,
}: SidebarUserFooterProps) {
  return (
    <div className="mx-6 flex items-center gap-3">
      <span
        aria-hidden="true"
        className={cn(
          "body-xs-medium flex size-9 shrink-0 items-center justify-center rounded-full",
          BRAND_SURFACE_CLASSES,
        )}
      >
        {initials}
      </span>

      <div className="min-w-0 flex-1">
        <p className="body-sm-medium truncate font-semibold text-foreground">
          {displayName}
        </p>

        <p className="body-xs-regular truncate text-muted-foreground">
          {roleLabel}
        </p>
      </div>

      <button
        type="button"
        onClick={onLogout}
        aria-label="Sign out"
        title="Sign out"
        className={cn(
          "inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-[var(--text-disabled,#838996)] transition-colors hover:bg-muted hover:text-foreground dark:text-muted-foreground",
          FOCUS_RING_CLASSES,
        )}
      >
        <LogOut aria-hidden="true" className="size-5" />
      </button>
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
