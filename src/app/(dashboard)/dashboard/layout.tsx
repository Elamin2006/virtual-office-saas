import type { ReactNode } from "react";

import { DashboardRouteGuard } from "@/features/dashboard/pages/dashboard-route-guard";
import { DashboardLayout } from "@/layouts/dashboard-layout";

interface DashboardGroupLayoutProps {
  children: ReactNode;
}

export default function DashboardGroupLayout({
  children,
}: DashboardGroupLayoutProps) {
  return (
    <DashboardRouteGuard>
      <DashboardLayout>{children}</DashboardLayout>
    </DashboardRouteGuard>
  );
}
