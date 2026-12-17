import { AttendanceStatusBadge } from "@/features/attendance/components/attendance-status-badge";
import {
  ATTENDANCE_STATUSES,
  type AttendanceStatus,
} from "@/features/attendance/data/attendance-mock";

interface AttendanceOverviewCardsProps {
  counts: Record<AttendanceStatus, number>;
}

export function AttendanceOverviewCards({
  counts,
}: AttendanceOverviewCardsProps) {
  return (
    <section
      aria-label="Attendance summary"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6"
    >
      {ATTENDANCE_STATUSES.map((status) => (
        <article key={status} className="rounded-2xl bg-card px-4 py-5">
          <AttendanceStatusBadge status={status} className="px-2" />

          <p className="text-heading-32 mt-3 font-bold tabular-nums text-foreground">
            {counts[status]}
          </p>
        </article>
      ))}
    </section>
  );
}
