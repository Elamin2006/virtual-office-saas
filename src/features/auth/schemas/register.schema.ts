import { z } from "zod";

import { normalizePhoneDigits } from "@/features/auth/lib/phone";
import type { TranslationKey } from "@/i18n/translations";

type Translate = (key: TranslationKey) => string;

export function createRegisterSchema(t: Translate) {
  return z
    .object({
      companyName: z
        .string()
        .trim()
        .min(1, t("register.validation.companyNameRequired")),

      fullName: z
        .string()
        .trim()
        .min(1, t("register.validation.fullNameRequired")),

      phoneCountryCode: z
        .string()
        .trim()
        .regex(/^\+\d{1,4}$/, t("register.placeholders.phone")),

      phoneNumber: z
        .string()
        .trim()
        .min(1, t("register.validation.phoneRequired"))
        .transform(normalizePhoneDigits)
        .pipe(
          z
            .string()
            .regex(/^\d{7,11}$/, t("register.validation.invalidPhone")),
        ),

      password: z
        .string()
        .min(1, t("register.validation.passwordRequired"))
        .min(8, t("register.validation.passwordMinLength")),

      confirmPassword: z
        .string()
        .min(1, t("register.validation.confirmPasswordRequired")),

      studentCount: z.enum(["1-20", "21-50", "51-200", "201+"], {
        error: t("register.validation.studentCountRequired"),
      }),

      acceptTerms: z
        .boolean()
        .refine((accepted) => accepted, t("register.validation.termsRequired")),
    })
    .superRefine((values, context) => {
      if (values.password !== values.confirmPassword) {
        context.addIssue({
          code: "custom",
          path: ["confirmPassword"],
          message: t("register.validation.passwordMismatch"),
        });
      }
    });
}

export type RegisterFormValues = z.infer<
  ReturnType<typeof createRegisterSchema>
>;
