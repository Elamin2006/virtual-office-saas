"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

import { DashboardRouteSkeleton } from "@/features/dashboard/components/dashboard-route-skeleton";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import { PATHS } from "@/lib/paths";
import { useAppSelector } from "@/stores/hooks";

interface DashboardRouteGuardProps {
  children: ReactNode;
}

export function DashboardRouteGuard({ children }: DashboardRouteGuardProps) {
  const router = useRouter();
  const pathname = usePathname();

  const { data: user, isPending } = useAuthSession();

  const authorizationSource = useAppSelector(
    (state) => state.authorization.source,
  );

  const isDemoSession = authorizationSource === "demo";
  const isAuthenticated = Boolean(user);

  // Distinguish an explicit sign-out (real or demo) from a cold visit to a
  // protected path, so logout lands on the intended destination without a
  // competing guard redirect that appends ?next=.
  const wasAuthenticatedRef = useRef(false);
  const wasDemoSessionRef = useRef(false);

  useEffect(() => {
    if (isDemoSession) {
      wasDemoSessionRef.current = true;
      return;
    }

    if (isPending) {
      return;
    }

    if (isAuthenticated) {
      wasAuthenticatedRef.current = true;
      return;
    }

    if (wasDemoSessionRef.current) {
      wasDemoSessionRef.current = false;
      wasAuthenticatedRef.current = false;
      router.replace(PATHS.authorizationDemo);
      return;
    }

    if (wasAuthenticatedRef.current) {
      wasAuthenticatedRef.current = false;
      router.replace(PATHS.login);
      return;
    }

    const nextPath =
      pathname && pathname.startsWith("/")
        ? `?next=${encodeURIComponent(pathname)}`
        : "";

    router.replace(`${PATHS.login}${nextPath}`);
  }, [isAuthenticated, isDemoSession, isPending, pathname, router]);

  if (isDemoSession) {
    return <>{children}</>;
  }

  if (isPending || !isAuthenticated) {
    return <DashboardRouteSkeleton />;
  }

  return <>{children}</>;
}
