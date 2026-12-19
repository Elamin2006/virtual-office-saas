import { StudentMetricCard } from "@/features/students/components/student-metric-card";
import type { StudentRecord } from "@/features/students/data/students-mock";

interface StudentsMetricsProps {
  students: readonly StudentRecord[];
  isMentor: boolean;
}

export function StudentsMetrics({ students, isMentor }: StudentsMetricsProps) {
  const belowMinimum = students.filter((student) => student.attendance < 80).length;
  const averageAttendance = students.length
    ? Math.round(students.reduce((total, student) => total + student.attendance, 0) / students.length)
    : 0;
  const lateArrivals = students.reduce((total, student) => total + student.late, 0);

  return (
    <section aria-label="Student statistics" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <StudentMetricCard
        label="Total students"
        value={String(isMentor ? students.length : 32)}
        detail={isMentor ? "Assigned to you" : "▲ 4 this month"}
        featured
      />
      <StudentMetricCard
        label="Avg. attendance"
        value={isMentor ? `${averageAttendance}%` : "88%"}
        detail="Minimum 80%"
      />
      <StudentMetricCard
        label="Below minimum"
        value={isMentor ? String(belowMinimum) : "4"}
        detail="Need follow-up"
      />
      <StudentMetricCard
        label="Late arrivals this week"
        value={isMentor ? String(lateArrivals) : "11"}
        detail={isMentor ? "Across assigned students" : "▼ 3 vs last week"}
      />
    </section>
  );
}
