import type { ReactNode } from "react";

import { AuthLayout } from "@/layouts/auth-layout";

interface AuthenticationLayoutProps {
  children: ReactNode;
}

export default function AuthenticationLayout({
  children,
}: AuthenticationLayoutProps) {
  return <AuthLayout>{children}</AuthLayout>;
}
