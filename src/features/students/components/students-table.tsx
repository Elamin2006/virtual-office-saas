"use client";

import { StudentAttendanceProgress } from "@/features/students/components/student-attendance-progress";
import { StudentStatusBadge } from "@/features/students/components/student-status-badge";
import type { StudentRecord } from "@/features/students/data/students-mock";
import { cn } from "@/lib/utils";

interface StudentsTableProps {
  students: readonly StudentRecord[];
  selectedStudentId: string | null;
  onSelectStudent: (studentId: string) => void;
}

const headerCell = "bg-[#F7F9FE] px-3 py-3 text-left text-xs font-medium text-muted-foreground first:rounded-l-lg last:rounded-r-lg";

export function StudentsTable({ students, selectedStudentId, onSelectStudent }: StudentsTableProps) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[650px] border-separate border-spacing-0 text-left">
        <caption className="sr-only">Students with cohort, mentor, attendance, late arrivals and status</caption>
        <thead>
          <tr>
            <th scope="col" className={headerCell}>Student</th>
            <th scope="col" className={headerCell}>Cohort</th>
            <th scope="col" className={headerCell}>Mentor</th>
            <th scope="col" className={headerCell}>Attendance</th>
            <th scope="col" className={headerCell}>Late</th>
            <th scope="col" className={headerCell}>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 py-12 text-center text-sm text-muted-foreground">No students match your search or cohort filter.</td>
            </tr>
          ) : students.map((student) => {
            const selected = student.id === selectedStudentId;
            return (
              <tr
                key={student.id}
                onClick={() => onSelectStudent(student.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelectStudent(student.id);
                  }
                }}
                tabIndex={0}
                aria-selected={selected}
                className={cn(
                  "cursor-pointer border-b border-border transition-colors hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--action-primary-default)]",
                  selected ? "bg-[#B9B3EB] text-slate-950" : "",
                )}
              >
                <td className="px-3 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden="true" className={cn("flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white", student.avatarClass)}>{student.initials}</span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">{student.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{student.phone}</p>
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 text-sm text-foreground">{student.cohort}</td>
                <td className="whitespace-nowrap px-3 py-3.5 text-sm text-foreground">{student.mentor}</td>
                <td className="px-3 py-3.5"><StudentAttendanceProgress value={student.attendance} /></td>
                <td className={cn("px-3 py-3.5 text-sm tabular-nums", student.late > 3 ? "font-medium text-amber-700" : "text-foreground")}>{student.late}</td>
                <td className="px-3 py-3.5"><StudentStatusBadge status={student.status} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
