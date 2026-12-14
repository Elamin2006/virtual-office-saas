import { z } from "zod";

import type { TranslationKey } from "@/i18n/translations";

export const OTP_CODE_LENGTH = 4;

const message = (key: TranslationKey) => key;

export const verifyOtpSchema = z.object({
  code: z
    .array(z.string())
    .length(OTP_CODE_LENGTH, message("invalidOtp"))
    .refine(
      (digits) => digits.every((digit) => /^\d$/.test(digit)),
      message("invalidOtp"),
    ),

  password: z.string().min(8, message("invalidNewPassword")),
});

export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;
