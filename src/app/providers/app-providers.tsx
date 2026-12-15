"use client";

import { useEffect, type ReactNode } from "react";
import { Provider } from "react-redux";

import { useAppSelector } from "@/stores/hooks";
import { store } from "@/stores/store";

interface AppProvidersProps {
  children: ReactNode;
}

function LanguageSync() {
  const language = useAppSelector((state) => state.preferences.language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  return null;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <Provider store={store}>
      <LanguageSync />
      {children}
    </Provider>
  );
}
