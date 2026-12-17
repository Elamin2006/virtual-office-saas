import { z } from "zod";

export const MESSAGE_MAX_LENGTH = 2000;

export const messageSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Write a message before sending.")
    .max(MESSAGE_MAX_LENGTH, "Keep messages under 2,000 characters."),
});

export type MessageFormValues = z.infer<typeof messageSchema>;
