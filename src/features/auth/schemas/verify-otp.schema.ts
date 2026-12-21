import { z } from "zod";

import type { TranslationKey } from "@/i18n/translations";

export const OTP_CODE_LENGTH = 6;

const message = (key: TranslationKey) => key;

export const verifyOtpSchema = z
  .object({
    code: z
      .array(z.string())
      .length(OTP_CODE_LENGTH, message("invalidOtp"))
      .refine(
        (digits) => digits.every((digit) => /^\d$/.test(digit)),
        message("invalidOtp"),
      ),

    password: z.string().min(8, message("invalidNewPassword")),

    confirmPassword: z
      .string()
      .min(1, message("confirmNewPasswordRequired"))
      .min(8, message("invalidNewPassword")),
  })
  .superRefine((values, context) => {
    if (values.password !== values.confirmPassword) {
      context.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: message("invalidConfirmPassword"),
      });
    }
  });

export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;
