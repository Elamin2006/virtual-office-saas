"use client";

import { StudentsDirectoryFilters } from "@/features/students/components/students-directory-filters";
import { StudentsTable } from "@/features/students/components/students-table";
import type { CohortFilter, StudentRecord } from "@/features/students/data/students-mock";

interface StudentsDirectoryProps {
  students: readonly StudentRecord[];
  cohort: CohortFilter;
  query: string;
  selectedStudentId: string | null;
  onCohortChange: (cohort: CohortFilter) => void;
  onQueryChange: (query: string) => void;
  onSelectStudent: (studentId: string) => void;
}

export function StudentsDirectory(props: StudentsDirectoryProps) {
  return (
    <section aria-label="Student directory" className="min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5">
      <StudentsDirectoryFilters cohort={props.cohort} query={props.query} onCohortChange={props.onCohortChange} onQueryChange={props.onQueryChange} />
      <StudentsTable students={props.students} selectedStudentId={props.selectedStudentId} onSelectStudent={props.onSelectStudent} />
    </section>
  );
}
