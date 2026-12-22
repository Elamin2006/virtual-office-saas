import { z } from "zod";

import { MEMBER_ROLES } from "@/features/members/api/members-api";

const E164_PHONE_PATTERN = /^\+[1-9]\d{6,14}$/;
const COUNTRY_CODE_PATTERN = /^[A-Z]{2}$/;

export const memberInviteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter the member's name.")
    .max(120, "Name must be 120 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(1, "Enter an international phone number.")
    .transform((value) => value.replace(/[\s()-]/g, ""))
    .pipe(
      z
        .string()
        .regex(
          E164_PHONE_PATTERN,
          "Use international format with a country code, like +201000000000.",
        ),
    ),
  country: z
    .string()
    .trim()
    .transform((value) => value.toUpperCase())
    .refine(
      (value) => value.length === 0 || COUNTRY_CODE_PATTERN.test(value),
      "Use a 2-letter country code, like EG, or leave it blank.",
    ),
  role: z
    .string()
    .refine(
      (value) => MEMBER_ROLES.some((role) => role === value),
      "Choose a role.",
    ),
});

export type MemberInviteFormValues = z.infer<typeof memberInviteSchema>;
