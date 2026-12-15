import { z } from "zod";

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
        .regex(/^\d[\d\s-]{5,14}$/, t("register.validation.invalidPhone")),

      password: z
        .string()
        .min(1, t("register.validation.passwordRequired"))
        .min(8, t("register.validation.passwordMinLength")),

      confirmPassword: z
        .string()
        .min(1, t("register.validation.confirmPasswordRequired")),

      studentCount: z.enum(["1-20", "21-50", "51-100", "100+"], {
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
