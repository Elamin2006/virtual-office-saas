import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import { AuthRouteSkeleton } from "@/features/auth/components/auth-route-skeleton";

export function RootLayout() {
  return (
    <Suspense fallback={<AuthRouteSkeleton />}>
      <Outlet />
    </Suspense>
  );
}
