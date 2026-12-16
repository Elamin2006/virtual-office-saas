"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark" | "system";

interface ThemeContextValue {
  theme: Theme;
  isDarkMode: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

interface ThemeSnapshot {
  theme: Theme;
  systemPrefersDark: boolean;
  isInitialized: boolean;
}

const STORAGE_KEY = "cirvo.theme";

const SERVER_SNAPSHOT: ThemeSnapshot = {
  theme: "system",
  systemPrefersDark: false,
  isInitialized: false,
};

let snapshot: ThemeSnapshot = SERVER_SNAPSHOT;
let isStoreInitialized = false;
let mediaQuery: MediaQueryList | null = null;

const listeners = new Set<() => void>();

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  children: ReactNode;
}

function isValidTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark" || value === "system";
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function updateSnapshot(nextSnapshot: ThemeSnapshot) {
  if (
    snapshot.theme === nextSnapshot.theme &&
    snapshot.systemPrefersDark === nextSnapshot.systemPrefersDark &&
    snapshot.isInitialized === nextSnapshot.isInitialized
  ) {
    return;
  }

  snapshot = nextSnapshot;
  emitChange();
}

function handleSystemPreferenceChange(event: MediaQueryListEvent) {
  updateSnapshot({
    ...snapshot,
    systemPrefersDark: event.matches,
  });
}

function initializeThemeStore() {
  if (isStoreInitialized) {
    return;
  }

  isStoreInitialized = true;

  mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  let savedTheme: Theme = "system";

  try {
    const storedTheme = localStorage.getItem(STORAGE_KEY);

    if (isValidTheme(storedTheme)) {
      savedTheme = storedTheme;
    }
  } catch {
    // Fall back to the system preference.
  }

  snapshot = {
    theme: savedTheme,
    systemPrefersDark: mediaQuery.matches,
    isInitialized: true,
  };

  mediaQuery.addEventListener("change", handleSystemPreferenceChange);
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  initializeThemeStore();

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ThemeSnapshot {
  return snapshot;
}

function getServerSnapshot(): ThemeSnapshot {
  return SERVER_SNAPSHOT;
}

function setStoredTheme(nextTheme: Theme) {
  updateSnapshot({
    ...snapshot,
    theme: nextTheme,
  });
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const themeSnapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const { theme, systemPrefersDark, isInitialized } = themeSnapshot;

  const isDarkMode = theme === "system" ? systemPrefersDark : theme === "dark";

  useEffect(() => {
    if (!isInitialized) {
      return;
    }

    const root = document.documentElement;

    root.classList.toggle("dark", isDarkMode);
    root.style.colorScheme = isDarkMode ? "dark" : "light";

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Theme remains active for the current session.
    }
  }, [theme, isDarkMode, isInitialized]);

  const setTheme = useCallback((nextTheme: Theme) => {
    setStoredTheme(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    const currentSnapshot = getSnapshot();

    const currentlyDark =
      currentSnapshot.theme === "system"
        ? currentSnapshot.systemPrefersDark
        : currentSnapshot.theme === "dark";

    setStoredTheme(currentlyDark ? "light" : "dark");
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDarkMode,
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider.");
  }

  return context;
}
