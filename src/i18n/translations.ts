import ar from "./locales/ar";
import en from "./locales/en";

export const translations = {
  en,
  ar,
} as const;

type Join<K extends string, P> = P extends string ? `${K}.${P}` : never;

type NestedTranslationKeys<T> = {
  [K in keyof T & string]: T[K] extends string
    ? K
    : T[K] extends Record<string, unknown>
      ? Join<K, NestedTranslationKeys<T[K]>>
      : never;
}[keyof T & string];

export type TranslationKey = NestedTranslationKeys<typeof en>;

export type Language = keyof typeof translations;
