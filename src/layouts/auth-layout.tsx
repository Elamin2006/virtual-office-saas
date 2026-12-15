import type { ReactNode } from "react";

import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { AuthBrandPanel } from "@/features/auth/components/auth-image-panel";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div
      className="relative grid min-h-dvh grid-rows-[auto_1fr] bg-neutral-100 text-foreground
      lg:h-dvh lg:grid-cols-[4fr_5fr] lg:grid-rows-1 lg:overflow-hidden"
    >
      <AuthBrandPanel />

      <div className="absolute inset-e-4 top-3 rounded-lg bg-neutral-100 lg:top-4">
        <LanguageSwitcher />
      </div>

      <main
        className="flex min-h-0 min-w-0 flex-col justify-center-safe px-5 sm:px-8
        lg:overflow-y-auto lg:px-0"
      >
        <div
          className="mx-auto w-full max-w-155.25 lg:max-w-200 lg:ps-16 lg:pe-12
          xl:ps-23 xl:pe-20"
        >
          {children}
        </div>
      </main>
    </div>
  );
}
