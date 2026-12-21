"use client";

import { useEffect } from "react";

import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import { buildAuthorizationSession } from "@/features/auth/lib/authorization";
import { useAppDispatch } from "@/stores/hooks";
import { loginSuccess, logout } from "@/stores/slices/auth-slice";
import {
  clearAuthorizationSession,
  setAuthorizationSession,
} from "@/stores/slices/authorization-slice";

/**
 * Mirrors the server-confirmed session from GET /me into the existing Redux
 * slices used by dashboard presentation components.
 */
export function AuthSessionSync() {
  const dispatch = useAppDispatch();
  const { data, isPending } = useAuthSession();

  useEffect(() => {
    if (isPending) {
      return;
    }

    if (data) {
      dispatch(loginSuccess(data));

      const authorizationSession = buildAuthorizationSession(data);

      if (authorizationSession) {
        dispatch(setAuthorizationSession(authorizationSession));
      } else {
        dispatch(clearAuthorizationSession());
      }

      return;
    }

    dispatch(logout());
    dispatch(clearAuthorizationSession());
  }, [data, dispatch, isPending]);

  return null;
}
