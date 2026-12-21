"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { AuthRouteSkeleton } from "@/features/auth/components/auth-route-skeleton";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import { getSafeNextPath } from "@/features/auth/lib/redirect";

interface AuthRouteGuardProps {
  children: ReactNode;
}

export function AuthRouteGuard({ children }: AuthRouteGuardProps) {
  const router = useRouter();

  const { data: user, isPending } = useAuthSession();
  const isAuthenticated = Boolean(user);

  useEffect(() => {
    if (!isPending && isAuthenticated) {
      const nextPath = getSafeNextPath(
        new URLSearchParams(window.location.search).get("next"),
      );

      router.replace(nextPath);
    }
  }, [isAuthenticated, isPending, router]);

  if (isPending || isAuthenticated) {
    return <AuthRouteSkeleton />;
  }

  return <>{children}</>;
}
