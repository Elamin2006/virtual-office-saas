"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { LanguageSwitcher } from "@/components/shared/language-switcher";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  MARKETING_NAV_ITEMS,
  MARKETING_PATHS,
} from "@/features/marketing-home/data/marketing-home-content";
import { useTranslation } from "@/i18n/use-translation";
import { cn } from "@/lib/utils";

import { MarketingLinkButton } from "./marketing-button";
import { Container } from "@/components/shared/container";
import { MarketingLogo } from "./marketing-logo";

const MOBILE_MENU_ID = "marketing-mobile-menu";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function MarketingHeader() {
  const { t, language } = useTranslation();
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  function closeMobileMenu() {
    setIsMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <MarketingLogo />

        <nav
          aria-label={t("marketingHome.nav.primaryLabel")}
          className="hidden lg:block"
        >
          <ul className="flex items-center gap-1">
            {MARKETING_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === MARKETING_PATHS.home &&
                pathname === MARKETING_PATHS.home;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      FOCUS_RING_CLASSES,
                      isActive
                        ? "text-slate-950"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-950",
                    )}
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          <MarketingLinkButton
            href={MARKETING_PATHS.signIn}
            variant="ghost"
            size="sm"
            className="hidden md:inline-flex"
          >
            {t("marketingHome.nav.signIn")}
          </MarketingLinkButton>

          <MarketingLinkButton
            href={MARKETING_PATHS.register}
            size="sm"
            className="hidden sm:inline-flex"
          >
            {t("marketingHome.nav.getStarted")}
          </MarketingLinkButton>

          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger
              aria-label={t("marketingHome.nav.openMenu")}
              aria-controls={MOBILE_MENU_ID}
              aria-expanded={isMobileOpen}
              className={cn(
                "inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 lg:hidden",
                FOCUS_RING_CLASSES,
              )}
            >
              <Menu aria-hidden="true" className="size-5" />
            </SheetTrigger>

            <SheetContent
              id={MOBILE_MENU_ID}
              side={language === "ar" ? "left" : "right"}
              className="border-slate-200 bg-white"
            >
              <SheetTitle className="sr-only">
                {t("marketingHome.nav.mobileTitle")}
              </SheetTitle>

              <SheetDescription className="sr-only">
                {t("marketingHome.nav.mobileDescription")}
              </SheetDescription>

              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <MarketingLogo onClick={closeMobileMenu} />

                <SheetClose
                  aria-label={t("marketingHome.nav.closeMenu")}
                  className={cn(
                    "inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950",
                    FOCUS_RING_CLASSES,
                  )}
                >
                  <X aria-hidden="true" className="size-5" />
                </SheetClose>
              </div>

              <nav
                aria-label={t("marketingHome.nav.mobileTitle")}
                className="flex-1 overflow-y-auto px-4 py-5"
              >
                <ul className="space-y-1">
                  {MARKETING_NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMobileMenu}
                        className={cn(
                          "block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950",
                          FOCUS_RING_CLASSES,
                        )}
                      >
                        {t(item.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="space-y-3 border-t border-slate-200 p-5">
                <LanguageSwitcher />

                <MarketingLinkButton
                  href={MARKETING_PATHS.signIn}
                  variant="secondary"
                  className="w-full"
                  onClick={closeMobileMenu}
                >
                  {t("marketingHome.nav.signIn")}
                </MarketingLinkButton>

                <MarketingLinkButton
                  href={MARKETING_PATHS.register}
                  className="w-full"
                  onClick={closeMobileMenu}
                >
                  {t("marketingHome.nav.getStarted")}
                </MarketingLinkButton>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
