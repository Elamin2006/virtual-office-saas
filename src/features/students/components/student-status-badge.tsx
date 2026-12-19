import { STUDENT_STATUS_STYLES, type StudentStatus } from "@/features/students/data/students-mock";
import { cn } from "@/lib/utils";

export function StudentStatusBadge({ status }: { status: StudentStatus }) {
  return <span className={cn("inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium", STUDENT_STATUS_STYLES[status])}>{status}</span>;
}
