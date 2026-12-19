"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudentAttendanceHistoryGrid } from "@/features/students/components/student-attendance-history-grid";
import { StudentMiniStat } from "@/features/students/components/student-mini-stat";
import { StudentStatusBadge } from "@/features/students/components/student-status-badge";
import type { StudentRecord } from "@/features/students/data/students-mock";

interface StudentProfileCardProps {
  student: StudentRecord | null;
  onOpenReport: () => void;
  onSendMessage: () => void;
}

export function StudentProfileCard({ student, onOpenReport, onSendMessage }: StudentProfileCardProps) {
  return (
    <aside aria-label="Selected student details" className="rounded-2xl border border-border bg-card p-5">
      {student ? (
        <>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className={`flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${student.avatarClass}`}>{student.initials}</span>
            <div className="min-w-0">
              <h2 className="truncate text-xl font-semibold text-foreground">{student.name}</h2>
              <p className="text-sm text-muted-foreground">{student.cohort} cohort</p>
              <div className="mt-1"><StudentStatusBadge status={student.status} /></div>
            </div>
          </div>

          <dl className="mt-5 space-y-3 text-sm">
            <DetailLine label="Mentor" value={student.mentor} />
            <DetailLine label="Mobile" value={student.phone} />
            <DetailLine label="Joined" value={student.joinedDate} />
            <DetailLine label="Last seen" value={student.joined} />
          </dl>

          <div className="mt-6 grid grid-cols-3 gap-2">
            <StudentMiniStat value={`${student.attendance}%`} label="Attendance" tone="green" />
            <StudentMiniStat value={student.connected} label="Connected" />
            <StudentMiniStat value={String(student.late)} label="Late" tone={student.late > 3 ? "amber" : "default"} />
          </div>

          <StudentAttendanceHistoryGrid days={student.weekly} />

          <div className="mt-5 flex flex-col gap-2">
            <Button size="48" className="h-10! w-full rounded-lg text-sm!" onClick={onOpenReport}>
              Open student report <ArrowUpRight aria-hidden="true" className="size-4" />
            </Button>
            <Button variant="outline" size="48" className="h-10! w-full rounded-lg text-sm!" onClick={onSendMessage}>
              <Mail aria-hidden="true" className="size-4" /> Send message
            </Button>
          </div>
        </>
      ) : (
        <div className="py-12 text-center text-sm text-muted-foreground">No student selected. Adjust your filters to see students.</div>
      )}
    </aside>
  );
}

function DetailLine({ label, value }: { label: string; value: string }) {
  return <div className="flex items-start justify-between gap-3"><dt className="text-muted-foreground">{label}</dt><dd className="max-w-[65%] text-right font-medium text-foreground">{value}</dd></div>;
}
