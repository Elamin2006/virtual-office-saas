"use client";

import { Suspense, type ReactNode } from "react";

import { DashboardSidebar } from "@/features/dashboard/components/dashboard-sidebar";

import { DashboardTopbar } from "@/features/dashboard/components/dashboard-topbar";

import { DashboardTopbarSkeleton } from "@/features/dashboard/components/dashboard-topbar-skeleton";

import { usePermissions } from "@/hooks/use-permissions";

import { getRoleLabel, ROLES } from "@/lib/authorization/permissions";

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-dvh bg-muted/30 text-foreground lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-col">
        <Suspense fallback={<DashboardTopbarSkeleton />}>
          <DashboardTopbar />
        </Suspense>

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
          These capabilities are available to your current demo session.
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
            Your current session includes administrative capabilities.
            Navigation availability is determined by your role and authorization
            rules.
          </p>
        </section>
      )}
    </div>
  );
}
