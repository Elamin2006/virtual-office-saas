export const STUDENT_COHORTS = ["Frontend", "Backend", "UI/UX"] as const;
export type StudentCohort = (typeof STUDENT_COHORTS)[number];
export type StudentStatus = "On track" | "Below min." | "Watching" | "Under review";
export type AttendanceDayStatus = "on-time" | "late" | "absent" | "empty";
export type CohortFilter = "All" | StudentCohort;

export interface StudentRecord {
  id: string;
  name: string;
  initials: string;
  phone: string;
  cohort: StudentCohort;
  mentor: string;
  attendance: number;
  late: number;
  status: StudentStatus;
  avatarClass: string;
  connected: string;
  joined: string;
  joinedDate: string;
  weekly: AttendanceDayStatus[];
}

export const STUDENT_DEMO_ROWS: StudentRecord[] = [
  { id: "sara-nabil", name: "Sara Nabil", initials: "SN", phone: "+20 10 1731 2397", cohort: "Frontend", mentor: "Omar Haddad", attendance: 92, late: 1, status: "On track", avatarClass: "bg-blue-500", connected: "71h", joined: "Today, 5:58 PM", joinedDate: "Sep 12, 2026", weekly: ["on-time", "late", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "absent", "on-time", "on-time"] },
  { id: "youssef-kamal", name: "Youssef Kamal", initials: "YK", phone: "+20 10 2462 2794", cohort: "Backend", mentor: "Hany Fathy", attendance: 84, late: 3, status: "On track", avatarClass: "bg-sky-500", connected: "64h", joined: "Today, 5:52 PM", joinedDate: "Sep 15, 2026", weekly: ["on-time", "on-time", "late", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time"] },
  { id: "karim-saeed", name: "Karim Saeed", initials: "KS", phone: "+20 10 3924 3588", cohort: "Backend", mentor: "Hany Fathy", attendance: 78, late: 5, status: "Below min.", avatarClass: "bg-red-600", connected: "58h", joined: "Today, 5:41 PM", joinedDate: "Sep 18, 2026", weekly: ["late", "on-time", "absent", "late", "on-time", "late", "on-time", "absent", "on-time", "late", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "late", "on-time", "on-time", "on-time"] },
  { id: "nour-hassan", name: "Nour Hassan", initials: "NH", phone: "+20 10 4655 3985", cohort: "UI/UX", mentor: "Layla Mansour", attendance: 81, late: 4, status: "Watching", avatarClass: "bg-emerald-700", connected: "61h", joined: "Today, 5:48 PM", joinedDate: "Sep 20, 2026", weekly: ["on-time", "late", "on-time", "on-time", "late", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time"] },
  { id: "mariam-tarek", name: "Mariam Tarek", initials: "MT", phone: "+20 10 6117 4779", cohort: "Frontend", mentor: "Omar Haddad", attendance: 93, late: 1, status: "Under review", avatarClass: "bg-violet-500", connected: "69h", joined: "Today, 5:55 PM", joinedDate: "Sep 22, 2026", weekly: ["on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time"] },
  { id: "ahmed-samir", name: "Ahmed Samir", initials: "AS", phone: "+20 10 6848 5176", cohort: "Backend", mentor: "Hany Fathy", attendance: 86, late: 2, status: "On track", avatarClass: "bg-teal-600", connected: "66h", joined: "Today, 5:57 PM", joinedDate: "Sep 24, 2026", weekly: ["on-time", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time"] },
  { id: "farida-ali", name: "Farida Ali", initials: "FA", phone: "+20 10 7579 5573", cohort: "UI/UX", mentor: "Layla Mansour", attendance: 79, late: 3, status: "Below min.", avatarClass: "bg-orange-700", connected: "57h", joined: "Today, 5:43 PM", joinedDate: "Sep 26, 2026", weekly: ["on-time", "late", "on-time", "absent", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time"] },
  { id: "ziad-morsy", name: "Ziad Morsy", initials: "ZM", phone: "+20 10 8310 5970", cohort: "Frontend", mentor: "Omar Haddad", attendance: 74, late: 6, status: "Below min.", avatarClass: "bg-indigo-500", connected: "54h", joined: "Today, 5:36 PM", joinedDate: "Sep 28, 2026", weekly: ["late", "on-time", "absent", "late", "on-time", "late", "on-time", "absent", "late", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time"] },
  { id: "salma-reda", name: "Salma Reda", initials: "SR", phone: "+20 10 4163 6396", cohort: "Frontend", mentor: "Omar Haddad", attendance: 88, late: 2, status: "On track", avatarClass: "bg-red-700", connected: "68h", joined: "Today, 5:59 PM", joinedDate: "Oct 01, 2026", weekly: ["on-time", "on-time", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "late", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time", "on-time"] },
];

export const STUDENT_ATTENDANCE_HISTORY = [
  { date: "Mon, Nov 23", schedule: "6:00 PM – 10:00 PM", joined: "5:58 PM", connected: "3h 58m", status: "On time" },
  { date: "Sun, Nov 22", schedule: "6:00 PM – 10:00 PM", joined: "6:08 PM", connected: "3h 42m", status: "Late" },
  { date: "Thu, Nov 19", schedule: "6:00 PM – 10:00 PM", joined: "5:55 PM", connected: "3h 55m", status: "On time" },
  { date: "Wed, Nov 18", schedule: "6:00 PM – 10:00 PM", joined: "—", connected: "—", status: "Excused" },
] as const;

export const STUDENT_STATUS_STYLES: Record<StudentStatus, string> = {
  "On track": "bg-emerald-50 text-emerald-700",
  "Below min.": "bg-red-50 text-red-700",
  Watching: "bg-amber-50 text-amber-700",
  "Under review": "bg-blue-50 text-blue-700",
};
