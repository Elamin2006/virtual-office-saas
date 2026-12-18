import { z } from "zod";

import {
  MEMBER_ROLES,
  MEMBER_TEAMS,
} from "@/features/members/data/members-mock";

const PHONE_LINE_PATTERN = /^\+\d[\d\s()-]*$/;
const MIN_PHONE_DIGITS = 7;
const MAX_PHONE_DIGITS = 15;

/**
 * Splits the textarea value into trimmed, non-empty phone number lines.
 */
export function parsePhoneLines(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function findInvalidPhoneLine(
  value: string,
): { lineNumber: number } | null {
  const rawLines = value.split(/\r?\n/);

  for (let index = 0; index < rawLines.length; index += 1) {
    const line = rawLines[index].trim();

    if (!line) {
      continue;
    }

    const digits = line.replace(/\D/g, "");
    const isValid =
      PHONE_LINE_PATTERN.test(line) &&
      digits.length >= MIN_PHONE_DIGITS &&
      digits.length <= MAX_PHONE_DIGITS;

    if (!isValid) {
      return { lineNumber: index + 1 };
    }
  }

  return null;
}

/**
 * Invite draft validation.
 *
 * Frontend demonstration only. No SMS is sent and the server remains
 * authoritative for invitations, phone normalization, and uniqueness.
 */
export const inviteMembersSchema = z.object({
  phoneNumbers: z
    .string()
    .trim()
    .min(1, "Enter at least one phone number.")
    .superRefine((value, ctx) => {
      if (!value) {
        return;
      }

      const invalidLine = findInvalidPhoneLine(value);

      if (invalidLine) {
        ctx.addIssue({
          code: "custom",
          message: `Line ${invalidLine.lineNumber}: enter a phone number with a country code, like +20 10 5555 0101.`,
        });
      }
    }),

  team: z
    .string()
    .refine(
      (value) => MEMBER_TEAMS.some((team) => team === value),
      "Choose a team.",
    ),

  role: z
    .string()
    .refine(
      (value) => MEMBER_ROLES.some((role) => role === value),
      "Choose a role.",
    ),
});

export type InviteMembersFormValues = z.infer<typeof inviteMembersSchema>;
