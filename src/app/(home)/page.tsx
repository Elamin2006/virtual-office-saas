import type { Metadata } from "next";
import Link from "next/link";

import { PATHS } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Cirvo | Virtual Office",
  description:
    "A virtual office platform for modern teams to manage members, workspaces, schedules, and sessions.",
};

const HIGHLIGHTS = [
  {
    title: "Workspaces",
    description:
      "Organize virtual workspaces and let members collaborate from anywhere.",
  },
  {
    title: "Schedules",
    description:
      "Coordinate sessions, attendance, and availability across your teams.",
  },
  {
    title: "Permissions",
    description:
      "Role-based access keeps every section limited to the right members.",
  },
];

export default function MarketingHomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <section className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          Virtual office platform
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Run your organization from one virtual office
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
          Cirvo brings members, workspaces, schedules, sessions, and attendance
          together so your team can operate from anywhere.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={PATHS.register}
            className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get started
          </Link>

          <Link
            href={PATHS.authorizationDemo}
            className="inline-flex items-center justify-center rounded-lg border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-muted"
          >
            Explore the demo
          </Link>
        </div>
      </section>

      <section
        aria-label="Platform highlights"
        className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {HIGHLIGHTS.map((highlight) => (
          <article
            key={highlight.title}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm"
          >
            <h2 className="font-semibold">{highlight.title}</h2>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {highlight.description}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
