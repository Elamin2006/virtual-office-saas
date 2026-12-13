import { Navigate, Outlet } from "react-router-dom";

import { useAppSelector } from "@/stores/hooks";
import { PATHS } from "../paths";

export function PublicRoute() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to={PATHS.dashboard} replace />;
  }

  return <Outlet />;
}
