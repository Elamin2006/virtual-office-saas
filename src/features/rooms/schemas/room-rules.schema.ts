import { z } from "zod";

/**
 * Room rule switches. Every rule is an explicit boolean choice; access is
 * still enforced by the server when backend integration is added.
 */
export const roomRulesSchema = z.object({
  isPrivate: z.boolean(),
  allowGuests: z.boolean(),
  microphone: z.boolean(),
  camera: z.boolean(),
  screenShare: z.boolean(),
  recordingAllowed: z.boolean(),
});

export type RoomRulesFormValues = z.infer<typeof roomRulesSchema>;
