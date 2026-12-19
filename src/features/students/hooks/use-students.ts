"use client";

import { useMemo, useState } from "react";

import {
  STUDENT_DEMO_ROWS,
  type CohortFilter,
  type StudentRecord,
} from "@/features/students/data/students-mock";
import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS, ROLES } from "@/lib/authorization/permissions";

function createInitialStudents(): StudentRecord[] {
  return STUDENT_DEMO_ROWS.map((student) => ({ ...student, weekly: [...student.weekly] }));
}

const COHORT_MENTORS: Record<StudentRecord["cohort"], string> = {
  Frontend: "Omar Haddad",
  Backend: "Hany Fathy",
  "UI/UX": "Layla Mansour",
};

function createInvitedStudent(phone: string, cohort: StudentRecord["cohort"], index: number): StudentRecord {
  const suffix = phone.replace(/\D/g, "").slice(-4) || String(index + 1).padStart(4, "0");
  const name = `New student ${suffix}`;
  return {
    id: `student-${Date.now()}-${index}`,
    name,
    initials: "NS",
    phone,
    cohort,
    mentor: COHORT_MENTORS[cohort],
    attendance: 0,
    late: 0,
    status: "Under review",
    avatarClass: "bg-cyan-600",
    connected: "0h",
    joined: "Invitation pending",
    joinedDate: "Today",
    weekly: Array.from({ length: 20 }, () => "empty" as const),
  };
}

export function useStudents() {
  const { session, hasPermission } = usePermissions();
  const isMentor = session?.role === ROLES.SENIOR_MENTOR;
  const canManage =
    session?.role === ROLES.PLATFORM_SUPER_ADMIN ||
    hasPermission(PERMISSIONS.MEMBERS_MANAGE);

  const [students, setStudents] = useState<StudentRecord[]>(createInitialStudents);
  const [cohort, setCohort] = useState<CohortFilter>("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("sara-nabil");
  const [notice, setNotice] = useState<string | null>(null);

  const mentorName = session?.user.name?.trim() ?? "";

  const scopedStudents = useMemo(
    () => students.filter((student) => !isMentor || (mentorName.length > 0 && student.mentor === mentorName)),
    [students, isMentor, mentorName],
  );

  const visibleStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return scopedStudents.filter((student) => {
      if (cohort !== "All" && student.cohort !== cohort) return false;
      if (
        normalizedQuery &&
        ![student.name, student.phone, student.cohort, student.mentor].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        )
      ) {
        return false;
      }
      return true;
    });
  }, [scopedStudents, cohort, query]);

  const selectedStudent =
    visibleStudents.find((student) => student.id === selectedId) ??
    visibleStudents[0] ??
    null;

  function addInvitedStudents(phoneNumbers: readonly string[], cohort: StudentRecord["cohort"]): void {
    if (phoneNumbers.length === 0) return;
    const newStudents = phoneNumbers.map((phone, index) => createInvitedStudent(phone, cohort, index));
    setStudents((current) => [...newStudents, ...current]);
    setSelectedId(newStudents[0].id);
    setCohort("All");
    setQuery("");
    setNotice(`Demo only: ${newStudents.length} student invitation${newStudents.length === 1 ? "" : "s"} were prepared. No SMS was sent.`);
  }

  function showNotice(message: string): void {
    setNotice(message);
  }

  function dismissNotice(): void {
    setNotice(null);
  }

  return {
    canManage,
    isMentor,
    students,
    scopedStudents,
    visibleStudents,
    selectedStudent,
    cohort,
    query,
    notice,
    setCohort,
    setQuery,
    setSelectedId,
    addInvitedStudents,
    showNotice,
    dismissNotice,
  };
}
