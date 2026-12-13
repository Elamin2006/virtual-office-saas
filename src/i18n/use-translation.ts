import { useAppDispatch, useAppSelector } from "@/stores/hooks";
import { setLanguage } from "@/stores/slices/preferences-slice";

import {
  translations,
  type Language,
  type TranslationKey,
} from "./translations";

export function useTranslation() {
  const dispatch = useAppDispatch();

  const language = useAppSelector((state) => state.preferences.language);

  function t(key: TranslationKey): string {
    return translations[language][key];
  }

  function changeLanguage(nextLanguage: Language) {
    dispatch(setLanguage(nextLanguage));
  }

  return {
    t,
    language,
    changeLanguage,
  };
}
