import {
  createBrowserRouter,
  Navigate,
  Outlet,
  type RouteObject,
} from "react-router-dom";

import { PermissionRoute } from "@/components/authorization/permission-route";
import AuthorizationDemoPage from "@/features/authorization/pages/authorization-demo-page";
import AuthorizationSectionPage from "@/features/authorization/pages/authorization-section-page";
import { DashboardLayout, DashboardOverview } from "@/layouts/dashboard-layout";
import { AuthLayout } from "@/layouts/auth-layout";
import { PERMISSIONS } from "@/lib/authorization/permissions";

import { ProtectedRoute } from "./guards/protected-routes";
import { PublicRoute } from "./guards/public-route";
import { RootLayout } from "./layouts/root-layout";
import { RouteErrorPage } from "./route-error-page";
import { PATHS, ROUTE_SEGMENTS } from "./paths";

import {
  ForgotPasswordPage,
  LoginPage,
  NotFoundPage,
  PasswordResetPage,
  RegisterPage,
  VerifyOtpPage,
} from "./lazy-pages";

const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        index: true,
        element: <Navigate to={PATHS.authorizationDemo} replace />,
      },

      {
        path: ROUTE_SEGMENTS.authorizationDemo,
        element: <AuthorizationDemoPage />,
      },

      // Public authentication routes
      {
        element: <PublicRoute />,
        children: [
          {
            element: (
              <AuthLayout>
                <Outlet />
              </AuthLayout>
            ),
            children: [
              {
                path: ROUTE_SEGMENTS.register,
                element: <RegisterPage />,
              },
              {
                path: ROUTE_SEGMENTS.login,
                element: <LoginPage />,
              },
              {
                path: ROUTE_SEGMENTS.forgotPassword,
                element: <ForgotPasswordPage />,
              },
              {
                path: ROUTE_SEGMENTS.verifyOtp,
                element: <VerifyOtpPage />,
              },
              {
                path: ROUTE_SEGMENTS.passwordReset,
                element: <PasswordResetPage />,
              },
            ],
          },
        ],
      },

      // Authenticated and permission-protected routes
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: ROUTE_SEGMENTS.dashboard,
            element: (
              <DashboardLayout>
                <Outlet />
              </DashboardLayout>
            ),
            children: [
              {
                index: true,
                element: (
                  <PermissionRoute permission={PERMISSIONS.DASHBOARD_VIEW}>
                    <DashboardOverview />
                  </PermissionRoute>
                ),
              },
              {
                path: "platform",
                element: (
                  <PermissionRoute permission={PERMISSIONS.PLATFORM_MANAGE}>
                    <AuthorizationSectionPage section="Platform management" />
                  </PermissionRoute>
                ),
              },
              {
                path: "members",
                element: (
                  <PermissionRoute permission={PERMISSIONS.MEMBERS_VIEW}>
                    <AuthorizationSectionPage section="Members" />
                  </PermissionRoute>
                ),
              },
              {
                path: "schedules",
                element: (
                  <PermissionRoute permission={PERMISSIONS.SCHEDULES_VIEW_OWN}>
                    <AuthorizationSectionPage section="Schedules" />
                  </PermissionRoute>
                ),
              },
              {
                path: "workspaces",
                element: (
                  <PermissionRoute permission={PERMISSIONS.WORKSPACES_VIEW}>
                    <AuthorizationSectionPage section="Workspaces" />
                  </PermissionRoute>
                ),
              },
              {
                path: "guest-space",
                element: (
                  <PermissionRoute permission={PERMISSIONS.GUEST_SPACE_JOIN}>
                    <AuthorizationSectionPage section="Guest space" />
                  </PermissionRoute>
                ),
              },
              {
                path: "attendance",
                element: (
                  <PermissionRoute permission={PERMISSIONS.ATTENDANCE_VIEW_OWN}>
                    <AuthorizationSectionPage section="Attendance" />
                  </PermissionRoute>
                ),
              },
              {
                path: "reports",
                element: (
                  <PermissionRoute permission={PERMISSIONS.REPORTS_VIEW}>
                    <AuthorizationSectionPage section="Reports" />
                  </PermissionRoute>
                ),
              },
              {
                path: "sessions",
                element: (
                  <PermissionRoute permission={PERMISSIONS.SESSIONS_JOIN}>
                    <AuthorizationSectionPage section="Sessions" />
                  </PermissionRoute>
                ),
              },
              {
                path: "settings",
                element: (
                  <PermissionRoute permission={PERMISSIONS.POLICIES_MANAGE}>
                    <AuthorizationSectionPage section="Settings" />
                  </PermissionRoute>
                ),
              },
            ],
          },
        ],
      },

      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
