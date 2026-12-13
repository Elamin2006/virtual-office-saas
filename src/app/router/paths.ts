export const ROUTE_SEGMENTS = {
  login: "login",
  forgotPassword: "forgot-password",
  dashboard: "dashboard",
  meetings: "meetings",
  employees: "employees",
  workspace: "workspace",
  settings: "settings",
} as const;

export const PATHS = {
  root: "/",
  login: `/${ROUTE_SEGMENTS.login}`,
  forgotPassword: `/${ROUTE_SEGMENTS.forgotPassword}`,
  dashboard: `/${ROUTE_SEGMENTS.dashboard}`,
  meetings: `/${ROUTE_SEGMENTS.meetings}`,
  employees: `/${ROUTE_SEGMENTS.employees}`,
  workspace: `/${ROUTE_SEGMENTS.workspace}`,
  settings: `/${ROUTE_SEGMENTS.settings}`,
} as const;
