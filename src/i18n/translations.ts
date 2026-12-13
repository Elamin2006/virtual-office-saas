import ar from "./locales/ar";
import en from "./locales/en";

export const translations = {
  en,
  ar,
} as const;

export type TranslationKey = keyof typeof en;
export type Language = keyof typeof translations;
