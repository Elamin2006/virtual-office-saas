"use client";

import {
  Building2,
  GraduationCap,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";

import { PATHS } from "@/lib/paths";
import { Button } from "@/components/ui/button";
import {
  getMockPermissionsForRole,
  getRoleLabel,
  ROLES,
  type Role,
} from "@/lib/authorization/permissions";
import { useAppDispatch } from "@/stores/hooks";
import { setDemoAuthorizationSession } from "@/stores/slices/authorization-slice";

interface DemoRole {
  role: Role;
  description: string;
  icon: LucideIcon;
}

const DEMO_ROLES: DemoRole[] = [
  {
    role: ROLES.PLATFORM_SUPER_ADMIN,
    description:
      "Manage the platform, organizations, plans, global settings, and operational health.",
    icon: ShieldCheck,
  },
  {
    role: ROLES.ORGANIZATION_ADMIN,
    description:
      "Manage organization members, schedules, workspaces, reports, and settings.",
    icon: Building2,
  },
  {
    role: ROLES.SENIOR_MENTOR,
    description:
      "View your schedule, join sessions, communicate, and review your attendance.",
    icon: Users,
  },
  {
    role: ROLES.STUDENT_MEMBER,
    description:
      "Join authorized workspaces, collaborate, and view your own schedule and attendance.",
    icon: GraduationCap,
  },
  {
    role: ROLES.GUEST,
    description:
      "Enter an authorized guest space with restricted access and features.",
    icon: UserRound,
  },
];

export default function AuthorizationDemoPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  function startDemo(role: Role) {
    const isPlatformAdmin = role === ROLES.PLATFORM_SUPER_ADMIN;

    const isGuest = role === ROLES.GUEST;

    const user = {
      id: `demo-${role}`,
      name: isPlatformAdmin
        ? "Alex Morgan"
        : isGuest
          ? "Guest User"
          : "Demo User",
      email: `${role}@cirvo.demo`,
    };

    const session = {
      user,
      role,
      permissions: getMockPermissionsForRole(role),
      organization: isPlatformAdmin
        ? null
        : {
            id: "demo-organization",
            name: "Bright Academy",
          },
    };

    // Demo access is isolated from real authentication: it never marks the
    // real auth slice as authenticated or writes to the sessions API.
    dispatch(setDemoAuthorizationSession(session));

    router.replace(PATHS.dashboard);
  }

  return (
    <main className="min-h-dvh bg-background px-4 py-10 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Cirvo · Frontend demonstration
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Authorization & Role-Based UI
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Select a demo role to inspect its navigation, accessible sections,
            and permission-controlled interface.
          </p>

          <div className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm leading-6 text-amber-800 dark:text-amber-300">
            Demo mode only. This selector creates a local mock session. It does
            not authenticate a real user or enforce security.
          </div>
        </header>

        <section
          aria-label="Available demo roles"
          className="grid gap-4 sm:grid-cols-2"
        >
          {DEMO_ROLES.map(({ role, description, icon: Icon }) => (
            <article
              key={role}
              className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
            >
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold">{getRoleLabel(role)}</h2>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                size="48"
                className="mt-6 w-full"
                onClick={() => startDemo(role)}
                rightIcon
              >
                Continue as {getRoleLabel(role)}
              </Button>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
