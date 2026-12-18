import { z } from "zod";

import { ROOM_PRIVACY_OPTIONS } from "@/features/rooms/data/rooms-mock";

const MAX_ROOM_NAME_LENGTH = 60;

/**
 * New room draft validation.
 *
 * Frontend demonstration only. The server remains authoritative for room
 * creation and access rules.
 */
export const newRoomSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter a room name.")
    .max(
      MAX_ROOM_NAME_LENGTH,
      `Keep the room name under ${MAX_ROOM_NAME_LENGTH} characters.`,
    ),

  privacy: z
    .string()
    .refine(
      (value) => ROOM_PRIVACY_OPTIONS.some((option) => option.value === value),
      "Choose a privacy option.",
    ),
});

export type NewRoomFormValues = z.infer<typeof newRoomSchema>;
