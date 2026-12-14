import { lazy } from "react";

export const LoginPage = lazy(() => import("@/features/auth/pages/login-page"));

export const ForgotPasswordPage = lazy(
  () => import("@/features/auth/pages/forgot-password-page"),
);

export const RegisterPage = lazy(
  () => import("@/features/auth/pages/register-page"),
);

export const VerifyOtpPage = lazy(
  () => import("@/features/auth/pages/verify-otp-page"),
);

export const PasswordResetPage = lazy(
  () => import("@/features/auth/pages/password-reset-page"),
);

export const NotFoundPage = lazy(() =>
  import("@/features/shared/pages/not-found-page").then((module) => ({
    default: module.NotFoundPage,
  })),
);
