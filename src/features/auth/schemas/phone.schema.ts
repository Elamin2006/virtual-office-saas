import { z } from "zod";

import type { TranslationKey } from "@/i18n/translations";
import { normalizePhoneDigits } from "@/features/auth/lib/phone";

const message = (key: TranslationKey) => key;

export const COUNTRY_CODES = ["EG", "AE", "SD"] as const;

export const phoneFormSchema = z.object({
  countryCode: z.enum(["EG", "AE", "SD"]),

  phone: z
    .string()
    .transform(normalizePhoneDigits)
    .pipe(z.string().regex(/^\d{7,11}$/, message("invalidPhone"))),
});

export type PhoneFormValues = z.infer<typeof phoneFormSchema>;
