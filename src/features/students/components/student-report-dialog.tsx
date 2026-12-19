"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { StudentMiniStat } from "@/features/students/components/student-mini-stat";
import { STUDENT_ATTENDANCE_HISTORY, type StudentRecord } from "@/features/students/data/students-mock";

interface StudentReportDialogProps {
  student: StudentRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function StudentReportDialog({ student, open, onOpenChange }: StudentReportDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[720px]">
        <DialogTitle>{student ? `${student.name} — attendance report` : "Student report"}</DialogTitle>
        <DialogDescription className="mt-1">Individual session history. Connected time reflects confirmed platform connection in this demonstration dataset.</DialogDescription>
        {student ? (
          <div className="mt-5 grid grid-cols-3 gap-3">
            <StudentMiniStat value={`${student.attendance}%`} label="Punctuality" tone="green" />
            <StudentMiniStat value={String(student.late)} label="Late arrivals" />
            <StudentMiniStat value={student.connected} label="Connected time" />
          </div>
        ) : null}
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-sm">
            <caption className="sr-only">Student attendance history</caption>
            <thead className="bg-muted text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="rounded-l-lg px-3 py-3">Date</th>
                <th scope="col" className="px-3 py-3">Schedule</th>
                <th scope="col" className="px-3 py-3">First join</th>
                <th scope="col" className="px-3 py-3">Connected</th>
                <th scope="col" className="rounded-r-lg px-3 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {STUDENT_ATTENDANCE_HISTORY.map((record) => (
                <tr key={record.date} className="border-b border-border">
                  <td className="px-3 py-3">{record.date}</td>
                  <td className="whitespace-nowrap px-3 py-3">{record.schedule}</td>
                  <td className="px-3 py-3">{record.joined}</td>
                  <td className="px-3 py-3">{record.connected}</td>
                  <td className="px-3 py-3">{record.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 flex justify-end">
          <Button size="48" className="h-10! w-auto! rounded-lg px-5 text-sm!" onClick={() => onOpenChange(false)}>Close report</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
