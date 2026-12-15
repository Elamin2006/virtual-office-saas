"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { PATHS } from "@/app/router/paths";
import { useAppHydration } from "@/app/providers/use-app-hydration";
import { DashboardRouteSkeleton } from "@/features/dashboard/components/dashboard-route-skeleton";
import { useAppSelector } from "@/stores/hooks";

interface DashboardRouteGuardProps {
  children: ReactNode;
}

export function DashboardRouteGuard({ children }: DashboardRouteGuardProps) {
  const router = useRouter();
  const isHydrated = useAppHydration();

  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    if (isHydrated && !isAuthenticated) {
      router.replace(PATHS.login);
    }
  }, [isAuthenticated, isHydrated, router]);

  if (!isHydrated || !isAuthenticated) {
    return <DashboardRouteSkeleton />;
  }

  return <>{children}</>;
}
