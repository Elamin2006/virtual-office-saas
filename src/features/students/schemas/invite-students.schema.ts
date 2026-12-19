import { createInviteMembersSchema } from "@/schemas/invite-members.schema";
import { STUDENT_COHORTS } from "@/features/students/data/students-mock";

export const inviteStudentsSchema = createInviteMembersSchema(STUDENT_COHORTS, [
  "Student",
]);
