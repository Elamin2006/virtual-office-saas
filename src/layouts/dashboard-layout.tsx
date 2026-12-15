"use client";

import {
  Activity,
  BarChart3,
  Building2,
  CalendarDays,
  DoorOpen,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldCheck,
  Users,
  Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

import { PATHS } from "@/app/router/paths";
import { usePermissions } from "@/hooks/use-permissions";
import {
  getRoleLabel,
  PERMISSIONS,
  ROLES,
  type Permission,
} from "@/lib/authorization/permissions";
import { useAppDispatch } from "@/stores/hooks";
import { logout } from "@/stores/slices/auth-slice";
import { clearAuthorizationSession } from "@/stores/slices/authorization-slice";

interface DashboardLayoutProps {
  children: ReactNode;
}

interface NavigationItem {
  label: string;
  to: string;
  permission: Permission;
  icon: LucideIcon;
  end?: boolean;
}

const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    label: "Overview",
    to: PATHS.dashboard,
    permission: PERMISSIONS.DASHBOARD_VIEW,
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "Platform",
    to: `${PATHS.dashboard}/platform`,
    permission: PERMISSIONS.PLATFORM_MANAGE,
    icon: ShieldCheck,
  },
  {
    label: "Members",
    to: `${PATHS.dashboard}/members`,
    permission: PERMISSIONS.MEMBERS_VIEW,
    icon: Users,
  },
  {
    label: "Schedules",
    to: `${PATHS.dashboard}/schedules`,
    permission: PERMISSIONS.SCHEDULES_VIEW_OWN,
    icon: CalendarDays,
  },
  {
    label: "Workspaces",
    to: `${PATHS.dashboard}/workspaces`,
    permission: PERMISSIONS.WORKSPACES_VIEW,
    icon: Building2,
  },
  {
    label: "Guest space",
    to: `${PATHS.dashboard}/guest-space`,
    permission: PERMISSIONS.GUEST_SPACE_JOIN,
    icon: DoorOpen,
  },
  {
    label: "Attendance",
    to: `${PATHS.dashboard}/attendance`,
    permission: PERMISSIONS.ATTENDANCE_VIEW_OWN,
    icon: Activity,
  },
  {
    label: "Reports",
    to: `${PATHS.dashboard}/reports`,
    permission: PERMISSIONS.REPORTS_VIEW,
    icon: BarChart3,
  },
  {
    label: "Sessions",
    to: `${PATHS.dashboard}/sessions`,
    permission: PERMISSIONS.SESSIONS_JOIN,
    icon: Video,
  },
  {
    label: "Settings",
    to: `${PATHS.dashboard}/settings`,
    permission: PERMISSIONS.POLICIES_MANAGE,
    icon: Settings,
  },
];

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const { session, hasPermission } = usePermissions();

  const visibleItems = NAVIGATION_ITEMS.filter((item) =>
    hasPermission(item.permission),
  );

  function handleLogout() {
    dispatch(logout());
    dispatch(clearAuthorizationSession());
    router.replace(PATHS.authorizationDemo);
  }

  function isActive(item: NavigationItem) {
    if (item.end) {
      return pathname === item.to;
    }

    return pathname === item.to || pathname.startsWith(`${item.to}/`);
  }

  return (
    <div className="min-h-dvh bg-muted/30 text-foreground lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="border-b border-border bg-card lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between border-b border-border px-5 py-5">
          <Link
            href={PATHS.dashboard}
            className="text-xl font-bold tracking-tight"
          >
            Cirvo
          </Link>

          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
            Demo
          </span>
        </div>

        <div className="border-b border-border px-5 py-4">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Current role
          </p>

          <p className="mt-1 font-semibold">
            {session ? getRoleLabel(session.role) : "No role"}
          </p>

          {session?.organization && (
            <p className="mt-1 text-sm text-muted-foreground">
              {session.organization.name}
            </p>
          )}
        </div>

        <nav
          aria-label="Main navigation"
          className="flex gap-2 overflow-x-auto p-3 lg:flex-1 lg:flex-col lg:overflow-y-auto"
        >
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);

            return (
              <Link
                key={item.to}
                href={item.to}
                aria-current={active ? "page" : undefined}
                className={[
                  "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                ].join(" ")}
              >
                <Icon aria-hidden="true" className="size-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden border-t border-border p-4 lg:block">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut aria-hidden="true" className="size-4" />
            Exit demo session
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="flex min-h-16 items-center justify-between border-b border-border bg-card px-4 py-3 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-semibold">
              {session?.user.name ?? "Demo user"}
            </p>

            <p className="text-xs text-muted-foreground">
              {session?.user.email}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted lg:hidden"
          >
            <LogOut aria-hidden="true" className="size-4" />
            Exit
          </button>
        </header>

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export function DashboardOverview() {
  const { session, permissions } = usePermissions();

  const isOrganizationAdmin = session?.role === ROLES.ORGANIZATION_ADMIN;
  const isPlatformAdmin = session?.role === ROLES.PLATFORM_SUPER_ADMIN;

  const cards = [
    {
      label: "Role",
      value: session ? getRoleLabel(session.role) : "Not assigned",
      description: "Current API-compatible role",
    },
    {
      label: "Permissions",
      value: String(permissions.length),
      description: "Permissions in the current session",
    },
    {
      label: "Organization",
      value: session?.organization?.name ?? "Platform",
      description: "Current organization context",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div>
        <p className="text-sm font-medium text-primary">
          Authorization overview
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Welcome, {session?.user.name}
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          This dashboard is rendered using the permissions assigned to your
          current demo session.
        </p>
      </div>

      <section
        aria-label="Session summary"
        className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {cards.map((card) => (
          <article
            key={card.label}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm"
          >
            <p className="text-sm text-muted-foreground">{card.label}</p>
            <p className="mt-3 wrap-break-word text-xl font-semibold">
              {card.value}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {card.description}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-8 rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Available capabilities</h2>

        <p className="mt-1 text-sm text-muted-foreground">
          These sections are visible according to the current permission set.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {permissions.map((permission) => (
            <span
              key={permission}
              className="rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium"
            >
              {permission}
            </span>
          ))}
        </div>
      </section>

      {(isOrganizationAdmin || isPlatformAdmin) && (
        <section className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5">
          <h2 className="font-semibold">Administrative access</h2>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Your current session includes administrative capabilities. The
            available navigation items are filtered by your permissions.
          </p>
        </section>
      )}
    </div>
  );
}
