import {
  createInviteMembersSchema,
  parsePhoneLines,
} from "@/schemas/invite-members.schema";
import {
  MEMBER_ROLES,
  MEMBER_TEAMS,
} from "@/features/members/data/members-mock";

export { parsePhoneLines };

export const inviteMembersSchema = createInviteMembersSchema(
  MEMBER_TEAMS,
  MEMBER_ROLES,
);

export type {
  InviteMembersFormValues,
  InviteMembersSchema,
} from "@/schemas/invite-members.schema";
