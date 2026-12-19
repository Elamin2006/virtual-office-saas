import { Video } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { DashboardHomeHeader } from "@/features/dashboard-home/components/dashboard-home-header";
import { DashboardSectionCard } from "@/features/dashboard-home/components/dashboard-section-card";
import { DashboardSectionLink } from "@/features/dashboard-home/components/dashboard-section-link";
import { DashboardSessionBanner } from "@/features/dashboard-home/components/dashboard-session-banner";
import { DashboardStatCard } from "@/features/dashboard-home/components/dashboard-stat-card";
import { DashboardStatusPill } from "@/features/dashboard-home/components/dashboard-status-pill";
import { STUDENT_DASHBOARD_MOCK } from "@/features/dashboard-home/data/dashboard-home-mock";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function StudentDashboard() {
  const data = STUDENT_DASHBOARD_MOCK;

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <DashboardHomeHeader greeting={data.greeting} subtitle={data.subtitle} />

      <DashboardSessionBanner session={data.nextSession} />

      <section
        aria-label="My attendance summary"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {data.stats.map((stat) => (
          <DashboardStatCard key={stat.id} stat={stat} />
        ))}
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <DashboardSectionCard
          title={data.scheduleTitle}
          action={
            <DashboardSectionLink href={data.scheduleHref}>
              Full schedule
            </DashboardSectionLink>
          }
        >
          <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex min-w-0 items-stretch gap-3.5">
              <span
                aria-hidden="true"
                className={cn(
                  "w-0.75 shrink-0 rounded-full",
                  data.todaySchedule.accentClassName,
                )}
              />

              <div className="min-w-0 py-0.5">
                <p className="body-sm-medium text-foreground">
                  {data.todaySchedule.title}
                </p>

                <p className="body-sm-regular mt-0.5 text-muted-foreground">
                  {data.todaySchedule.schedule}
                </p>
              </div>
            </div>

            <DashboardStatusPill
              label={data.todaySchedule.statusLabel}
              tone={data.todaySchedule.statusTone}
            />
          </div>

          <p className="body-sm-regular mt-4 rounded-xl bg-muted/70 p-3.5 text-muted-foreground">
            {data.scheduleNote}
          </p>
        </DashboardSectionCard>

        <DashboardSectionCard title={data.mentorMessageTitle}>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={cn(
                "body-xs-medium flex size-9 shrink-0 items-center justify-center rounded-full text-white",
                data.mentorMessage.avatarClassName,
              )}
            >
              {data.mentorMessage.initials}
            </span>

            <div className="min-w-0">
              <p className="body-sm-medium text-foreground">
                {data.mentorMessage.name}
              </p>

              <p className="body-xs-regular mt-0.5 text-muted-foreground">
                {data.mentorMessage.timeLabel}
              </p>
            </div>
          </div>

          <p className="body-md-medium mt-4 text-foreground">
            {data.mentorMessage.message}
          </p>
        </DashboardSectionCard>

        <DashboardSectionCard
          title={data.recordingsTitle}
          action={
            <DashboardSectionLink href={data.recordingsHref}>
              All recordings
            </DashboardSectionLink>
          }
        >
          <ul className="divide-y divide-border">
            {data.recordings.map((recording) => (
              <li
                key={recording.id}
                className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300">
                    <Video
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.75}
                    />
                  </span>

                  <div className="min-w-0">
                    <p className="body-sm-medium truncate text-foreground">
                      {recording.title}
                    </p>

                    <p className="body-xs-regular mt-0.5 text-muted-foreground">
                      {recording.duration}
                    </p>
                  </div>
                </div>

                <Link
                  href={data.recordingsHref}
                  aria-label={`Watch ${recording.title}`}
                  className={cn(
                    "body-sm-medium inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card px-4 text-foreground/80 transition-colors hover:bg-muted hover:text-foreground",
                    FOCUS_RING_CLASSES,
                  )}
                >
                  watch
                </Link>
              </li>
            ))}
          </ul>
        </DashboardSectionCard>
      </div>

      <p className="text-center text-[11px] text-muted-foreground">
        Dashboard preview · Schedule, attendance, and recording figures are
        static demonstration data.
      </p>
    </div>
  );
}
