"use client";

import { useState } from "react";

import {
  InviteMembersDialog,
  type InviteMembersResult,
} from "@/components/shared/invite-members-dialog";
import { StudentMessageDialog } from "@/features/students/components/student-message-dialog";
import { StudentProfileCard } from "@/features/students/components/student-profile-card";
import { StudentReportDialog } from "@/features/students/components/student-report-dialog";
import { StudentsDirectory } from "@/features/students/components/students-directory";
import { StudentsMetrics } from "@/features/students/components/students-metrics";
import { StudentsNotice } from "@/features/students/components/students-notice";
import { StudentsPageHeader } from "@/features/students/components/students-page-header";
import {
  STUDENT_COHORTS,
} from "@/features/students/data/students-mock";
import { useStudents } from "@/features/students/hooks/use-students";
import { inviteStudentsSchema } from "@/features/students/schemas/invite-students.schema";
import { exportStudentsToExcel } from "@/features/students/utils/student-export";

const STUDENT_INVITATION_ROLES = ["Student"] as const;

export function StudentsPage() {
  const students = useStudents();
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isMessageOpen, setIsMessageOpen] = useState(false);

  function handleInviteSubmitted(result: InviteMembersResult) {
    const cohort = STUDENT_COHORTS.find(
      (option) => option === result.team,
    );

    if (!cohort || result.role !== "Student") return;

    students.addInvitedStudents(result.phoneNumbers, cohort);
    setIsInviteOpen(false);
  }

  async function handleExport() {
    try {
      await exportStudentsToExcel(students.visibleStudents);
      students.showNotice(
        `Exported ${students.visibleStudents.length} student records to Excel.`,
      );
    } catch {
      students.showNotice("The Excel export could not be generated. Please try again.");
    }
  }

  function handleMessageSubmit(message: string) {
    if (!students.selectedStudent) return;

    students.showNotice(
      `Demo only: your message to ${students.selectedStudent.name} was composed locally (${message.length} characters). No message was sent.`,
    );
    setIsMessageOpen(false);
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <StudentsPageHeader
        canManage={students.canManage}
        onInvite={() => setIsInviteOpen(true)}
        onExport={() => void handleExport()}
      />
      <StudentsNotice
        message={students.notice}
        onDismiss={students.dismissNotice}
      />
      <StudentsMetrics
        students={students.scopedStudents}
        isMentor={students.isMentor}
      />
      <div className="grid min-w-0 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_318px]">
        <StudentsDirectory
          students={students.visibleStudents}
          cohort={students.cohort}
          query={students.query}
          selectedStudentId={students.selectedStudent?.id ?? null}
          onCohortChange={students.setCohort}
          onQueryChange={students.setQuery}
          onSelectStudent={students.setSelectedId}
        />
        <StudentProfileCard
          student={students.selectedStudent}
          onOpenReport={() => setIsReportOpen(true)}
          onSendMessage={() => setIsMessageOpen(true)}
        />
      </div>

      {isInviteOpen ? (
        <InviteMembersDialog
          onClose={() => setIsInviteOpen(false)}
          onSubmitted={handleInviteSubmitted}
          schema={inviteStudentsSchema}
          teams={STUDENT_COHORTS}
          roles={STUDENT_INVITATION_ROLES}
          defaultRole="Student"
          title="Invite students"
          description="Add students to your organization. Invitations are demonstrated locally; no SMS will be sent."
        />
      ) : null}

      <StudentReportDialog
        student={students.selectedStudent}
        open={isReportOpen}
        onOpenChange={setIsReportOpen}
      />
      <StudentMessageDialog
        student={students.selectedStudent}
        open={isMessageOpen}
        onOpenChange={setIsMessageOpen}
        onSubmit={handleMessageSubmit}
      />
    </div>
  );
}
