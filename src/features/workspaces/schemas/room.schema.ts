import { z } from "zod";

import type {
  CreateRoomPayload,
  RoomPrivacy,
  WorkspaceRoom,
} from "@/features/workspaces/api/workspaces-api";

const MAX_ROOM_NAME_LENGTH = 120;

function requiredIntegerString(
  label: string,
  minimum: number,
): z.ZodString {
  return z
    .string()
    .trim()
    .min(1, `Enter ${label}.`)
    .regex(/^-?\d+$/, `Use a whole number for ${label}.`)
    .refine(
      (value) => Number(value) >= minimum,
      `Use ${minimum} or more for ${label}.`,
    );
}

function isRoomPrivacyValue(value: string): boolean {
  return value === "public" || value === "private";
}

export const roomFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter a room name.")
    .max(
      MAX_ROOM_NAME_LENGTH,
      `Room name must be ${MAX_ROOM_NAME_LENGTH} characters or fewer.`,
    ),
  privacy: z.string().refine(isRoomPrivacyValue, "Choose a privacy option."),
  bounds: z.object({
    x: requiredIntegerString("x", 0),
    y: requiredIntegerString("y", 0),
    w: requiredIntegerString("width", 1),
    h: requiredIntegerString("height", 1),
  }),
  guestsAllowed: z.boolean(),
  microphoneAllowed: z.boolean(),
  cameraAllowed: z.boolean(),
  screenShareAllowed: z.boolean(),
  recordingAllowed: z.boolean(),
  memberIds: z.array(z.string()),
});

export type RoomFormValues = z.infer<typeof roomFormSchema>;

export function createDefaultRoomFormValues(): RoomFormValues {
  return {
    name: "",
    privacy: "",
    bounds: {
      x: "0",
      y: "0",
      w: "4",
      h: "4",
    },
    guestsAllowed: false,
    microphoneAllowed: false,
    cameraAllowed: true,
    screenShareAllowed: true,
    recordingAllowed: false,
    memberIds: [],
  };
}

export function roomToFormValues(room: WorkspaceRoom): RoomFormValues {
  return {
    name: room.name,
    privacy: room.privacy,
    bounds: {
      x: String(room.bounds.x),
      y: String(room.bounds.y),
      w: String(room.bounds.w),
      h: String(room.bounds.h),
    },
    guestsAllowed: Boolean(room.guests_allowed),
    microphoneAllowed: Boolean(room.microphone_allowed),
    cameraAllowed: Boolean(room.camera_allowed),
    screenShareAllowed: Boolean(room.screen_share_allowed),
    recordingAllowed: Boolean(room.recording_allowed),
    memberIds: (room.members ?? []).map((member) => member.id),
  };
}

export function roomFormValuesToPayload(
  values: RoomFormValues,
): CreateRoomPayload {
  const privacy: RoomPrivacy =
    values.privacy === "private" ? "private" : "public";

  const payload: CreateRoomPayload = {
    name: values.name.trim(),
    privacy,
    bounds: {
      x: Number(values.bounds.x),
      y: Number(values.bounds.y),
      w: Number(values.bounds.w),
      h: Number(values.bounds.h),
    },
    guests_allowed: values.guestsAllowed,
    microphone_allowed: values.microphoneAllowed,
    camera_allowed: values.cameraAllowed,
    screen_share_allowed: values.screenShareAllowed,
    recording_allowed: values.recordingAllowed,
  };

  if (privacy === "private") {
    payload.member_ids = values.memberIds;
  }

  return payload;
}

export { MAX_ROOM_NAME_LENGTH };
