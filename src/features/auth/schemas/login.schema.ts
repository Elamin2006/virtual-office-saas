import { z } from "zod";

import type { TranslationKey } from "@/i18n/translations";

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function normalizePhone(value: string): string {
  return value
    .replace(/[\s-]/g, "")
    .replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));
}

const message = (key: TranslationKey) => key;

export const loginSchema = z.object({
  countryCode: z.enum(["EG", "AE", "SD"]),

  phone: z
    .string()
    .transform(normalizePhone)
    .pipe(z.string().regex(/^\d{7,11}$/, message("invalidPhone"))),

  password: z.string().min(6, message("invalidPassword")),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
