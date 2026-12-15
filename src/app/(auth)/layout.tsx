import type { ReactNode } from "react";

import { AuthRouteGuard } from "@/features/auth/components/auth-route-guard";
import { AuthLayout } from "@/layouts/auth-layout";

interface AuthenticationLayoutProps {
  children: ReactNode;
}

export default function AuthenticationLayout({
  children,
}: AuthenticationLayoutProps) {
  return (
    <AuthRouteGuard>
      <AuthLayout>{children}</AuthLayout>
    </AuthRouteGuard>
  );
}
