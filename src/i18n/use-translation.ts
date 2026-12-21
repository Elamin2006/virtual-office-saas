import { useAppDispatch, useAppSelector } from "@/stores/hooks";
import { setLanguage } from "@/stores/slices/preferences-slice";

import {
  translations,
  type Language,
  type TranslationKey,
} from "./translations";

function resolveTranslation(language: Language, key: TranslationKey): string {
  const value = key.split(".").reduce<unknown>((current, segment) => {
    if (
      typeof current !== "object" ||
      current === null ||
      !(segment in current)
    ) {
      return undefined;
    }

    return (current as Record<string, unknown>)[segment];
  }, translations[language]);

  return typeof value === "string" ? value : key;
}

export function useTranslation() {
  const dispatch = useAppDispatch();

  const language = useAppSelector((state) => state.preferences.language);

  function t(key: TranslationKey): string {
    return resolveTranslation(language, key);
  }

  function changeLanguage(nextLanguage: Language) {
    dispatch(setLanguage(nextLanguage));
  }

  function translateError(message: string): string {
    const translated = resolveTranslation(language, message as TranslationKey);

    return translated === message ? message : translated;
  }

  return {
    t,
    language,
    changeLanguage,
    translateError,
  };
}
