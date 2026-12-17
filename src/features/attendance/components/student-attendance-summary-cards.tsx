import type { StudentAttendanceSummary } from "@/features/attendance/data/attendance-mock";

interface StudentAttendanceSummaryCardsProps {
  summary: StudentAttendanceSummary;
}

export function StudentAttendanceSummaryCards({
  summary,
}: StudentAttendanceSummaryCardsProps) {
  return (
    <section
      aria-label="Student attendance summary"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      <article className="rounded-xl border border-border bg-card px-5 py-4">
        <p className="body-xs-regular text-muted-foreground">Present</p>

        <p className="mt-1 text-[22px] leading-7 font-bold tabular-nums text-foreground">
          {summary.present}
        </p>

        <p className="body-xs-regular mt-0.5 text-[#0F7B54]">
          of {summary.cohortTotal}
        </p>
      </article>

      <SummaryCard label="Late" value={summary.late} />

      <SummaryCard label="Absent" value={summary.absent} />

      <SummaryCard
        label="Avg. connected"
        value={summary.averageConnectedLabel}
      />
    </section>
  );
}

interface SummaryCardProps {
  label: string;
  value: string | number;
}

function SummaryCard({ label, value }: SummaryCardProps) {
  return (
    <article className="rounded-xl border border-border bg-card px-5 py-4">
      <p className="body-xs-regular text-muted-foreground">{label}</p>

      <p className="mt-1 text-[22px] leading-7 font-bold tabular-nums text-foreground">
        {value}
      </p>

      <p aria-hidden="true" className="body-xs-regular mt-0.5 min-h-4" />
    </article>
  );
}
