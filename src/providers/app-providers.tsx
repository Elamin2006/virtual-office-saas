"use client";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";

import { AuthSessionSync } from "@/features/auth/components/auth-session-sync";
import { ThemeProvider } from "@/providers/theme-provider";
import { useAppSelector } from "@/stores/hooks";
import { makeStore, type AppStore } from "@/stores/store";

import {
  AUTHORIZATION_STORAGE_KEY,
  isAuthorizationSession,
  restoreDemoAuthorizationSession,
} from "@/stores/slices/authorization-slice";

import {
  isLanguage,
  LANGUAGE_STORAGE_KEY,
  restoreLanguage,
} from "@/stores/slices/preferences-slice";

import { markHydrated } from "@/stores/slices/hydration-slice";

const LEGACY_AUTH_STORAGE_KEY = "cirvo.mock-auth";
const LEGACY_AUTHORIZATION_STORAGE_KEY = "cirvo.mock-authorization";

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
    const demoAuthorizationSession = readStoredValue(
      AUTHORIZATION_STORAGE_KEY,
      isAuthorizationSession,
    );

    const language = readStoredLanguage();

    try {
      localStorage.removeItem(LEGACY_AUTH_STORAGE_KEY);
      localStorage.removeItem(LEGACY_AUTHORIZATION_STORAGE_KEY);
    } catch {
      // Ignore storage errors when localStorage is unavailable.
    }

    store.dispatch(restoreDemoAuthorizationSession(demoAuthorizationSession));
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

  const authorizationSession = useAppSelector(
    (state) => state.authorization.session,
  );

  const authorizationSource = useAppSelector(
    (state) => state.authorization.source,
  );

  const language = useAppSelector((state) => state.preferences.language);

  useEffect(() => {
    if (!isHydrated) return;

    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);

      // Only the isolated authorization demo is persisted. Real session state
      // comes from the server and is never written to browser storage.
      if (authorizationSource === "demo" && authorizationSession) {
        localStorage.setItem(
          AUTHORIZATION_STORAGE_KEY,
          JSON.stringify(authorizationSession),
        );
      } else {
        localStorage.removeItem(AUTHORIZATION_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors when localStorage is unavailable.
    }
  }, [
    authorizationSession,
    authorizationSource,
    isHydrated,
    language,
  ]);

  return null;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [store] = useState(makeStore);
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: false,
            staleTime: 30_000,
          },
          mutations: {
            retry: false,
          },
        },
      }),
  );

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <Provider store={store}>
          <StoreHydration store={store} />
          <LanguageSync />
          <StatePersistence />
          <AuthSessionSync />
          {children}
        </Provider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
