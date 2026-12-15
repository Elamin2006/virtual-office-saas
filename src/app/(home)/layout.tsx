import Link from "next/link";
import type { ReactNode } from "react";

import { PATHS } from "@/lib/paths";

interface MarketingLayoutProps {
  children: ReactNode;
}

const NAVIGATION = [
  {
    label: "Home",
    href: PATHS.root,
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href={PATHS.root} className="text-2xl font-bold tracking-tight">
            Cirvo
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={PATHS.login}
              className="hidden rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-muted sm:inline-flex"
            >
              Sign in
            </Link>

            <Link
              href={PATHS.register}
              className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Get started
            </Link>
          </div>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex gap-5 overflow-x-auto border-t border-border px-4 py-3 md:hidden"
        >
          {NAVIGATION.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main>{children}</main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div className="md:col-span-2">
            <Link
              href={PATHS.root}
              className="text-2xl font-bold tracking-tight"
            >
              Cirvo
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              A virtual office platform designed to help organizations
              collaborate, manage workspaces, coordinate schedules, and connect
              their teams.
            </p>
          </div>

          <div>
            <h2 className="font-semibold">Explore</h2>

            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-foreground">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-foreground">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold">Account</h2>

            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href={PATHS.login} className="hover:text-foreground">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href={PATHS.register} className="hover:text-foreground">
                  Create account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <p>© {new Date().getFullYear()} Cirvo. All rights reserved.</p>
            <p>Virtual office platform.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
