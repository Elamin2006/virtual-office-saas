import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { isPermission, isRole } from "@/lib/authorization/permissions";
import type { AuthorizationSession } from "@/types/authorization";

interface AuthorizationState {
  session: AuthorizationSession | null;
}

const AUTHORIZATION_STORAGE_KEY = "cirvo.mock-authorization";

function isAuthorizationSession(value: unknown): value is AuthorizationSession {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const session = value as Record<string, unknown>;

  if (
    typeof session.user !== "object" ||
    session.user === null ||
    !isRole(session.role) ||
    !Array.isArray(session.permissions)
  ) {
    return false;
  }

  const user = session.user as Record<string, unknown>;

  const validUser =
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string";

  const validPermissions = session.permissions.every(isPermission);

  const validOrganization =
    session.organization === null ||
    (typeof session.organization === "object" &&
      session.organization !== null &&
      typeof (session.organization as Record<string, unknown>).id ===
        "string" &&
      typeof (session.organization as Record<string, unknown>).name ===
        "string");

  return validUser && validPermissions && validOrganization;
}

function getInitialSession(): AuthorizationSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedSession = localStorage.getItem(AUTHORIZATION_STORAGE_KEY);

    if (!storedSession) {
      return null;
    }

    const parsedSession: unknown = JSON.parse(storedSession);

    return isAuthorizationSession(parsedSession) ? parsedSession : null;
  } catch {
    return null;
  }
}

const initialState: AuthorizationState = {
  session: getInitialSession(),
};

const authorizationSlice = createSlice({
  name: "authorization",
  initialState,
  reducers: {
    setAuthorizationSession(
      state,
      action: PayloadAction<AuthorizationSession>,
    ) {
      state.session = action.payload;
    },

    clearAuthorizationSession(state) {
      state.session = null;
    },
  },
});

export const { setAuthorizationSession, clearAuthorizationSession } =
  authorizationSlice.actions;

export default authorizationSlice.reducer;
