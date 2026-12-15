import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { isPermission, isRole } from "@/lib/authorization/permissions";
import type { AuthorizationSession } from "@/types/authorization";

interface AuthorizationState {
  session: AuthorizationSession | null;
}

export const AUTHORIZATION_STORAGE_KEY = "cirvo.mock-authorization";

export function isAuthorizationSession(
  value: unknown,
): value is AuthorizationSession {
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

const initialState: AuthorizationState = {
  session: null,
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

    restoreAuthorizationSession(
      state,
      action: PayloadAction<AuthorizationSession | null>,
    ) {
      state.session = action.payload;
    },

    clearAuthorizationSession(state) {
      state.session = null;
    },
  },
});

export const {
  setAuthorizationSession,
  restoreAuthorizationSession,
  clearAuthorizationSession,
} = authorizationSlice.actions;

export default authorizationSlice.reducer;
