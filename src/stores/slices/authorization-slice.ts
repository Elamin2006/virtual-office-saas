import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { isPermission, isRole } from "@/lib/authorization/permissions";
import type { AuthorizationSession } from "@/types/authorization";

export type AuthorizationSource = "session" | "demo";

interface AuthorizationState {
  session: AuthorizationSession | null;
  source: AuthorizationSource | null;
}

export const AUTHORIZATION_STORAGE_KEY = "cirvo.demo-authorization";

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
    (typeof user.email === "string" || user.email === null);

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
  source: null,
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
      state.source = "session";
    },

    clearAuthorizationSession(state) {
      if (state.source !== "session") {
        return;
      }

      state.session = null;
      state.source = null;
    },

    setDemoAuthorizationSession(
      state,
      action: PayloadAction<AuthorizationSession>,
    ) {
      state.session = action.payload;
      state.source = "demo";
    },

    restoreDemoAuthorizationSession(
      state,
      action: PayloadAction<AuthorizationSession | null>,
    ) {
      if (!action.payload) {
        return;
      }

      state.session = action.payload;
      state.source = "demo";
    },

    clearDemoAuthorizationSession(state) {
      state.session = null;
      state.source = null;
    },
  },
});

export const {
  setAuthorizationSession,
  clearAuthorizationSession,
  setDemoAuthorizationSession,
  restoreDemoAuthorizationSession,
  clearDemoAuthorizationSession,
} = authorizationSlice.actions;

export default authorizationSlice.reducer;
