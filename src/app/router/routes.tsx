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
import {
  ForgotPasswordPage,
  LoginPage,
  NotFoundPage,
  PasswordResetPage,
  RegisterPage,
  VerifyOtpPage,
} from "./lazy-pages";

import { AuthLayout } from "@/layouts/auth-layout";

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
                element: (
                    <PasswordResetPage />
                ),
              },
            ],
          },
        ],
      },

      // Protected routes
      {
        element: <ProtectedRoute />,
        children: [
          // Add protected dashboard routes here.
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
