"use client";

import { useTranslation } from "@/i18n/use-translation";

export function LanguageSwitcher() {
  const { language, changeLanguage, t } = useTranslation();

  function toggleLanguage() {
    changeLanguage(language === "en" ? "ar" : "en");
  }

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
      aria-label="Change interface language"
    >
      {t("languageToggle")}
    </button>
  );
}
