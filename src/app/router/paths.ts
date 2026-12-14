export const ROUTE_SEGMENTS = {
  register: "register",
  login: "login",
  forgotPassword: "forgot-password",
  dashboard: "dashboard",
 
} as const;

export const PATHS = {
  root: "/",
  register: `/${ROUTE_SEGMENTS.register}`,
  login: `/${ROUTE_SEGMENTS.login}`,
  forgotPassword: `/${ROUTE_SEGMENTS.forgotPassword}`,
  dashboard: `/${ROUTE_SEGMENTS.dashboard}`,
 
} as const;
