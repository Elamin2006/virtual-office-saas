"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Container } from "@/components/shared/container";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { ThemeToggleButton } from "@/components/shared/theme-toggle-button";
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
import { MarketingLogo } from "./marketing-logo";

const MOBILE_MENU_ID = "marketing-mobile-menu";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

const SECURITY_ROUTE = "/security";

export function MarketingHeader() {
  const { t, language } = useTranslation();
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  function closeMobileMenu() {
    setIsMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 text-foreground backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <MarketingLogo />

        <nav
          aria-label={t("marketingHome.nav.primaryLabel")}
          className="hidden lg:block"
        >
          <ul className="flex items-center gap-1">
            {MARKETING_NAV_ITEMS.map((item) => {
              const href =
                item.labelKey === "marketingHome.nav.security"
                  ? SECURITY_ROUTE
                  : item.href;

              const isActive =
                pathname === href ||
                (href !== "/" && pathname.startsWith(`${href}/`));

              return (
                <li key={item.href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      FOCUS_RING_CLASSES,
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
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

          <ThemeToggleButton
            className="size-9 rounded-lg"
            lightLabel={
              language === "ar"
                ? "التبديل إلى الوضع الفاتح"
                : "Switch to light mode"
            }
            darkLabel={
              language === "ar"
                ? "التبديل إلى الوضع الداكن"
                : "Switch to dark mode"
            }
          />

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
                "inline-flex size-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted lg:hidden",
                FOCUS_RING_CLASSES,
              )}
            >
              <Menu aria-hidden="true" className="size-5" />
            </SheetTrigger>

            <SheetContent
              id={MOBILE_MENU_ID}
              side={language === "ar" ? "left" : "right"}
              className="border-border bg-background text-foreground"
            >
              <SheetTitle className="sr-only">
                {t("marketingHome.nav.mobileTitle")}
              </SheetTitle>

              <SheetDescription className="sr-only">
                {t("marketingHome.nav.mobileDescription")}
              </SheetDescription>

              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <MarketingLogo onClick={closeMobileMenu} />

                <SheetClose
                  aria-label={t("marketingHome.nav.closeMenu")}
                  className={cn(
                    "inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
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
                  {MARKETING_NAV_ITEMS.map((item) => {
                    const href =
                      item.labelKey === "marketingHome.nav.security"
                        ? SECURITY_ROUTE
                        : item.href;

                    const isActive = pathname === href;

                    return (
                      <li key={item.href}>
                        <Link
                          href={href}
                          onClick={closeMobileMenu}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                            FOCUS_RING_CLASSES,
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground",
                          )}
                        >
                          {t(item.labelKey)}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="space-y-3 border-t border-border p-5">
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
