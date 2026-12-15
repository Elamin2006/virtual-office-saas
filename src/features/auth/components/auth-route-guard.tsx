"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { useAppHydration } from "@/providers/use-app-hydration";
import { PATHS } from "@/lib/paths";
import { AuthRouteSkeleton } from "@/features/auth/components/auth-route-skeleton";
import { useAppSelector } from "@/stores/hooks";

interface AuthRouteGuardProps {
  children: ReactNode;
}

export function AuthRouteGuard({ children }: AuthRouteGuardProps) {
  const router = useRouter();
  const isHydrated = useAppHydration();

  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    if (isHydrated && isAuthenticated) {
      router.replace(PATHS.dashboard);
    }
  }, [isAuthenticated, isHydrated, router]);

  if (!isHydrated || isAuthenticated) {
    return <AuthRouteSkeleton />;
  }

  return <>{children}</>;
}
