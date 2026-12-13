import {
  createBrowserRouter,
  Navigate,
  type RouteObject,
} from "react-router-dom";

import { ProtectedRoute } from "./guards/protected-routes";
import { PublicRoute } from "./guards/public-route";
import { RootLayout } from "./layouts/root-layout";
import { RouteErrorPage } from "./route-error-page";
import { PATHS, ROUTE_SEGMENTS } from "./paths";

import { AuthLayout } from "@/layouts/auth-layout";
import { DashboardLayout } from "@/layouts/dashboard-layout";

import  LoginPage  from "@/features/auth/pages/login-page";
import  ForgotPasswordPage  from "@/features/auth/pages/forgot-password-page";
import { NotFoundPage } from "@/features/shared/pages/not-found-page";

const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        index: true,
        element: <Navigate to={PATHS.dashboard} replace />,
      },

      // Public routes
      {
        element: <PublicRoute />,
        children: [
          {
            element: <AuthLayout />,
            children: [
              {
                path: ROUTE_SEGMENTS.login,
                element: <LoginPage />,
              },
              {
                path: ROUTE_SEGMENTS.forgotPassword,
                element: <ForgotPasswordPage />,
              },
            ],
          },
        ],
      },

      // Protected routes
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <DashboardLayout />,
            children: [
              // {
              //   path: ROUTE_SEGMENTS.dashboard,
              //   element: <DashboardPage />,
              // },
             
            ],
          },
        ],
      },

      // Unknown routes
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
