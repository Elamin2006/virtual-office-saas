import { Navigate, Outlet, useLocation } from "react-router-dom";

import { PATHS } from "../paths";
import { useAppSelector } from "@/stores/hooks";

export function ProtectedRoute() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  const location = useLocation();

  if (!isAuthenticated) {
    const requestedPath = [
      location.pathname,
      location.search,
      location.hash,
    ].join("");

    return (
      <Navigate to={PATHS.login} replace state={{ from: requestedPath }} />
    );
  }

  return <Outlet />;
}
