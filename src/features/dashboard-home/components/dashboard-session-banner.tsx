import Link from "next/link";

import type { DashboardHeroSession } from "@/features/dashboard-home/data/dashboard-home-mock";

const BANNER_BACKGROUND =
  "linear-gradient(93deg, #0e7490 0%, #14405f 38%, #0f2547 72%, #0b1630 100%)";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

interface DashboardSessionBannerProps {
  session: DashboardHeroSession;
}

export function DashboardSessionBanner({
  session,
}: DashboardSessionBannerProps) {
  return (
    <section
      aria-label="Your next session"
      className="rounded-2xl px-6 py-6 text-white shadow-sm sm:px-8"
      style={{ background: BANNER_BACKGROUND }}
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="min-w-0">
          <p className="body-sm-regular text-cyan-50/85">{session.eyebrow}</p>

          <h2 className="text-heading-20 sm:text-heading-24 mt-1.5 font-bold tracking-tight text-white">
            {session.title}
          </h2>

          <p className="body-sm-regular mt-1 text-white/75">
            {session.detail}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3 md:justify-end">
          <Link
            href={session.primaryAction.href}
            className={`button-primary body-sm-medium inline-flex h-10 items-center justify-center rounded-lg px-5 font-medium text-white transition ${FOCUS_RING_CLASSES}`}
          >
            {session.primaryAction.label}
          </Link>

          {session.secondaryAction ? (
            <Link
              href={session.secondaryAction.href}
              className={`body-sm-medium inline-flex h-10 items-center justify-center rounded-lg border border-white/45 bg-transparent px-4 font-medium text-white transition-colors hover:bg-white/10 ${FOCUS_RING_CLASSES}`}
            >
              {session.secondaryAction.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
