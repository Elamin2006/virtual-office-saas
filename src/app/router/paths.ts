export const ROUTE_SEGMENTS = {
  register: "register",
  login: "login",
  forgotPassword: "forgot-password",
  verifyOtp: "verify-otp",
  passwordReset: "password-reset",
  dashboard: "dashboard",
} as const;

export const PATHS = {
  root: "/",
  register: `/${ROUTE_SEGMENTS.register}`,
  login: `/${ROUTE_SEGMENTS.login}`,
  forgotPassword: `/${ROUTE_SEGMENTS.forgotPassword}`,
  verifyOtp: `/${ROUTE_SEGMENTS.verifyOtp}`,
  passwordReset: `/${ROUTE_SEGMENTS.passwordReset}`,
  dashboard: `/${ROUTE_SEGMENTS.dashboard}`,
} as const;
