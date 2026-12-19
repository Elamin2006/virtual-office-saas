import { cn } from "@/lib/utils";

import { DashboardHomeHeader } from "@/features/dashboard-home/components/dashboard-home-header";
import { DashboardSectionCard } from "@/features/dashboard-home/components/dashboard-section-card";
import { DashboardSectionLink } from "@/features/dashboard-home/components/dashboard-section-link";
import { DashboardSessionBanner } from "@/features/dashboard-home/components/dashboard-session-banner";
import { DashboardStatCard } from "@/features/dashboard-home/components/dashboard-stat-card";
import { DashboardStatusPill } from "@/features/dashboard-home/components/dashboard-status-pill";
import { MENTOR_DASHBOARD_MOCK } from "@/features/dashboard-home/data/dashboard-home-mock";

export function MentorDashboard() {
  const data = MENTOR_DASHBOARD_MOCK;

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <DashboardHomeHeader greeting={data.greeting} subtitle={data.subtitle} />

      <DashboardSessionBanner session={data.nextSession} />

      <section
        aria-label="Today's summary"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {data.stats.map((stat) => (
          <DashboardStatCard key={stat.id} stat={stat} />
        ))}
      </section>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <DashboardSectionCard title={data.todaySessionsTitle}>
          <ul className="divide-y divide-border">
            {data.todaySessions.map((session) => (
              <li
                key={session.id}
                className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-stretch gap-3.5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "w-0.75 shrink-0 rounded-full",
                      session.accentClassName,
                    )}
                  />

                  <div className="min-w-0 py-0.5">
                    <p className="body-sm-medium text-foreground">
                      {session.title}
                    </p>

                    <p className="body-sm-regular mt-0.5 text-muted-foreground">
                      {session.schedule}
                    </p>
                  </div>
                </div>

                <DashboardStatusPill
                  label={session.statusLabel}
                  tone={session.statusTone}
                />
              </li>
            ))}
          </ul>
        </DashboardSectionCard>

        <DashboardSectionCard
          title={data.followUpTitle}
          action={
            <DashboardSectionLink href={data.followUpHref}>
              View all
            </DashboardSectionLink>
          }
        >
          <ul className="divide-y divide-border">
            {data.followUpStudents.map((student) => (
              <li
                key={student.id}
                className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "body-xs-medium flex size-9 shrink-0 items-center justify-center rounded-full text-white",
                      student.avatarClassName,
                    )}
                  >
                    {student.initials}
                  </span>

                  <div className="min-w-0">
                    <p className="body-sm-medium text-foreground">
                      {student.name}
                    </p>

                    <p className="body-sm-regular mt-0.5 text-muted-foreground">
                      {student.note}
                    </p>
                  </div>
                </div>

                <DashboardStatusPill
                  label={student.statusLabel}
                  tone={student.statusTone}
                />
              </li>
            ))}
          </ul>
        </DashboardSectionCard>
      </div>

      <p className="text-center text-[11px] text-muted-foreground">
        Dashboard preview · Sessions, attendance, and recording figures are
        static demonstration data.
      </p>
    </div>
  );
}
