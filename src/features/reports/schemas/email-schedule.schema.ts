import { z } from "zod";

import { REPORT_PERIODS } from "@/features/reports/data/reports-mock";

const frequencyValues: readonly string[] = REPORT_PERIODS.map(
  (period) => period.value,
);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_RECIPIENTS = 10;

/**
 * Splits the recipients input into trimmed, non-empty email addresses.
 * Commas, semicolons, and new lines are accepted as separators.
 */
export function parseRecipients(value: string): string[] {
  return value
    .split(/[,;\r\n]+/)
    .map((recipient) => recipient.trim())
    .filter((recipient) => recipient.length > 0);
}

/**
 * Email schedule draft validation.
 *
 * Frontend demonstration only. No email is scheduled and the server remains
 * authoritative for report delivery, recipients, and timezone.
 */
export const emailScheduleSchema = z.object({
  frequency: z
    .string()
    .refine(
      (value) => frequencyValues.includes(value),
      "Choose how often the report is sent.",
    ),

  recipients: z
    .string()
    .trim()
    .min(1, "Enter at least one recipient email address.")
    .superRefine((value, ctx) => {
      const recipients = parseRecipients(value);

      if (recipients.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Enter at least one recipient email address.",
        });

        return;
      }

      const invalidRecipient = recipients.find(
        (recipient) => !EMAIL_PATTERN.test(recipient),
      );

      if (invalidRecipient) {
        ctx.addIssue({
          code: "custom",
          message: `"${invalidRecipient}" is not a valid email address.`,
        });

        return;
      }

      if (recipients.length > MAX_RECIPIENTS) {
        ctx.addIssue({
          code: "custom",
          message: `Add ${MAX_RECIPIENTS} recipients or fewer.`,
        });
      }
    }),
});

export type EmailScheduleFormValues = z.infer<typeof emailScheduleSchema>;
