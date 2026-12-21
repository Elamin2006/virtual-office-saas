import { z } from "zod";

import { phoneFormSchema } from "@/features/auth/schemas/phone.schema";
import type { TranslationKey } from "@/i18n/translations";

const message = (key: TranslationKey) => key;

export const loginSchema = phoneFormSchema.extend({
  password: z.string().min(6, message("invalidPassword")),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
