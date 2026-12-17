import { z } from "zod";

import {
  VIRTUAL_OFFICE_ACCESS_LINK_TYPES,
  VIRTUAL_OFFICE_ROOM_IDS,
} from "@/features/virtual-office/data/virtual-office-mock";

const accessLinkTypeValues: readonly string[] =
  VIRTUAL_OFFICE_ACCESS_LINK_TYPES;

const roomValues: readonly string[] = VIRTUAL_OFFICE_ROOM_IDS;

// UI default only. Access-link expiry policy is not finalized in the SRS.
const DEFAULT_EXPIRY_DAYS = 30;

function formatDateInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getDefaultAccessLinkExpiryDate(): string {
  const expiry = new Date();
  expiry.setDate(expiry.getDate() + DEFAULT_EXPIRY_DAYS);

  return formatDateInput(expiry);
}

function isDateOnOrAfterToday(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);

  const selected = new Date(year, month - 1, day);

  if (
    selected.getFullYear() !== year ||
    selected.getMonth() !== month - 1 ||
    selected.getDate() !== day
  ) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return selected.getTime() >= today.getTime();
}

export const createAccessLinkSchema = z.object({
  type: z
    .string()
    .refine(
      (value) => accessLinkTypeValues.includes(value),
      "Select an access type.",
    ),

  room: z
    .string()
    .refine((value) => roomValues.includes(value), "Select a room."),

  expires: z
    .string()
    .min(1, "Select an expiry date.")
    .refine(
      (value) => isDateOnOrAfterToday(value),
      "Select today or a future date.",
    ),

  participantCap: z
    .number()
    .int("Use a whole number.")
    .min(1, "At least 1 participant.")
    .max(100, "Maximum 100 participants."),

  hostApproval: z.boolean(),
  microphone: z.boolean(),
  camera: z.boolean(),
  screenShare: z.boolean(),
  chat: z.boolean(),
});

export type CreateAccessLinkFormValues = z.infer<typeof createAccessLinkSchema>;
