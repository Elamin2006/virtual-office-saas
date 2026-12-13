import { Outlet } from "react-router-dom";

import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { useTranslation } from "@/i18n/use-translation";

export function AuthLayout() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-8">
        <span className="text-xl font-bold tracking-tight">{t("brand")}</span>

        <LanguageSwitcher />
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>

      <footer className="border-t border-border px-5 py-4 text-center text-sm text-muted-foreground">
        {t("brand")} · Virtual Office
      </footer>
    </div>
  );
}
