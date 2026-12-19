import { cn } from "@/lib/utils";
import type { AttendanceDayStatus } from "@/features/students/data/students-mock";

interface StudentAttendanceHistoryGridProps {
  days: readonly AttendanceDayStatus[];
}

const DAY_STYLES: Record<AttendanceDayStatus, string> = {
  "on-time": "bg-emerald-700",
  late: "bg-amber-600",
  absent: "bg-red-600",
  empty: "bg-muted",
};

const DAY_LABELS: Record<AttendanceDayStatus, string> = {
  "on-time": "On time",
  late: "Late",
  absent: "Absent",
  empty: "No record",
};

export function StudentAttendanceHistoryGrid({ days }: StudentAttendanceHistoryGridProps) {
  return (
    <section aria-label="Attendance over the last 20 sessions" className="mt-6">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-medium">Last 4 weeks</h3>
        <span className="text-xs text-muted-foreground">20 sessions</span>
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {days.map((day, index) => (
          <span key={`${index}-${day}`} title={DAY_LABELS[day]} aria-label={`Session ${index + 1}: ${DAY_LABELS[day]}`} className={cn("h-5 rounded-md", DAY_STYLES[day])} />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
        <Legend color="bg-emerald-700" label="On time" />
        <Legend color="bg-amber-600" label="Late" />
        <Legend color="bg-red-600" label="Absent" />
      </div>
    </section>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return <span className="inline-flex items-center gap-1"><span aria-hidden="true" className={cn("size-2 rounded-full", color)} />{label}</span>;
}
