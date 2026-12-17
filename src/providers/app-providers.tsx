"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";

import { ThemeProvider } from "@/providers/theme-provider";
import { useAppSelector } from "@/stores/hooks";
import { makeStore, type AppStore } from "@/stores/store";

import {
  AUTH_STORAGE_KEY,
  isAuthUser,
  restoreAuthUser,
} from "@/stores/slices/auth-slice";

import {
  AUTHORIZATION_STORAGE_KEY,
  isAuthorizationSession,
  restoreAuthorizationSession,
} from "@/stores/slices/authorization-slice";

import {
  isLanguage,
  LANGUAGE_STORAGE_KEY,
  restoreLanguage,
} from "@/stores/slices/preferences-slice";

import { markHydrated } from "@/stores/slices/hydration-slice";

interface AppProvidersProps {
  children: ReactNode;
}

function readStoredValue<T>(
  key: string,
  validator: (value: unknown) => value is T,
): T | null {
  try {
    const storedValue = localStorage.getItem(key);

    if (!storedValue) return null;

    const parsedValue: unknown = JSON.parse(storedValue);

    return validator(parsedValue) ? parsedValue : null;
  } catch {
    return null;
  }
}

function readStoredLanguage(): "en" | "ar" {
  try {
    const language = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    return isLanguage(language) ? language : "en";
  } catch {
    return "en";
  }
}

function StoreHydration({ store }: { store: AppStore }) {
  useEffect(() => {
    const authUser = readStoredValue(AUTH_STORAGE_KEY, isAuthUser);

    const authorizationSession = readStoredValue(
      AUTHORIZATION_STORAGE_KEY,
      isAuthorizationSession,
    );

    const language = readStoredLanguage();

    store.dispatch(restoreAuthUser(authUser));
    store.dispatch(restoreAuthorizationSession(authorizationSession));
    store.dispatch(restoreLanguage(language));
    store.dispatch(markHydrated());
  }, [store]);

  return null;
}

function LanguageSync() {
  const language = useAppSelector((state) => state.preferences.language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  return null;
}

function StatePersistence() {
  const isHydrated = useAppSelector((state) => state.hydration.isHydrated);

  const authUser = useAppSelector((state) => state.auth.user);

  const authorizationSession = useAppSelector(
    (state) => state.authorization.session,
  );

  const language = useAppSelector((state) => state.preferences.language);

  useEffect(() => {
    if (!isHydrated) return;

    try {
      if (authUser) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authUser));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }

      if (authorizationSession) {
        localStorage.setItem(
          AUTHORIZATION_STORAGE_KEY,
          JSON.stringify(authorizationSession),
        );
      } else {
        localStorage.removeItem(AUTHORIZATION_STORAGE_KEY);
      }

      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors when localStorage is unavailable.
    }
  }, [isHydrated, authUser, authorizationSession, language]);

  return null;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [store] = useState(makeStore);

  return (
    <ThemeProvider>
      <Provider store={store}>
        <StoreHydration store={store} />
        <LanguageSync />
        <StatePersistence />
        {children}
      </Provider>
    </ThemeProvider>
  );
}
