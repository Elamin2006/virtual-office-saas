/**
 * Demonstration data only.
 *
 * These rooms, occupants, and access rules are static mock fixtures used to
 * exercise the Rooms UI. They do not represent live presence or real room
 * configuration, and room access remains enforced by the server.
 */

export type RoomAccessKind = "public" | "private" | "members" | "guests";

export type RoomPrivacy = "public" | "private" | "members";

export type RoomIllustrationTone =
  | "blue"
  | "violet"
  | "rose"
  | "cyan"
  | "amber"
  | "emerald";

export interface RoomOccupant {
  id: string;
  name: string;
  initials: string;
  avatarClassName: string;
}

export interface RoomRules {
  isPrivate: boolean;
  allowGuests: boolean;
  microphone: boolean;
  camera: boolean;
  screenShare: boolean;
  recordingAllowed: boolean;
}

export interface RoomItem {
  id: string;
  name: string;
  access: RoomAccessKind;
  illustrationTone: RoomIllustrationTone;
  occupants: RoomOccupant[];
  rules: RoomRules;
}

export interface RoomDraft {
  name: string;
  privacy: RoomPrivacy;
}

export interface RoomAccessBadge {
  label: string;
  dotClassName: string;
  pillClassName: string;
}

export const ROOM_ACCESS_BADGES: Record<RoomAccessKind, RoomAccessBadge> = {
  public: {
    label: "Public",
    dotClassName: "bg-[#0EA371] dark:bg-emerald-400",
    pillClassName:
      "bg-[#EFF5F3] text-[#0F7B54] dark:bg-emerald-500/15 dark:text-emerald-200",
  },
  private: {
    label: "Private, invite only",
    dotClassName: "bg-[#CA4444] dark:bg-rose-400",
    pillClassName:
      "bg-[#F5F0F0] text-[#C42B2B] dark:bg-rose-500/15 dark:text-rose-200",
  },
  members: {
    label: "Members only",
    dotClassName: "bg-[#3B82F6] dark:bg-blue-400",
    pillClassName:
      "bg-[#EFF2F9] text-[#2346A8] dark:bg-blue-500/15 dark:text-blue-200",
  },
  guests: {
    label: "Guests allowed",
    dotClassName: "bg-[#F59E0B] dark:bg-amber-400",
    pillClassName:
      "bg-[#F8EFE3] text-[#B45309] dark:bg-amber-500/15 dark:text-amber-200",
  },
};

export const ROOM_PRIVACY_OPTIONS: ReadonlyArray<{
  value: RoomPrivacy;
  label: string;
}> = [
  { value: "public", label: "Public" },
  { value: "private", label: "Private, invite only" },
  { value: "members", label: "Members only" },
];

export const ROOM_PRIVACY_VALUES: readonly RoomPrivacy[] =
  ROOM_PRIVACY_OPTIONS.map((option) => option.value);

export const ROOM_RULE_FIELDS: ReadonlyArray<{
  name: keyof RoomRules;
  label: string;
}> = [
  { name: "isPrivate", label: "Private room" },
  { name: "allowGuests", label: "Allow guests" },
  { name: "microphone", label: "Microphone" },
  { name: "camera", label: "Camera" },
  { name: "screenShare", label: "Screen share" },
  { name: "recordingAllowed", label: "Recording allowed" },
];

const ROOM_ILLUSTRATION_TONES: readonly RoomIllustrationTone[] = [
  "blue",
  "violet",
  "rose",
  "cyan",
  "amber",
  "emerald",
];

export function getNextRoomIllustrationTone(
  index: number,
): RoomIllustrationTone {
  return ROOM_ILLUSTRATION_TONES[index % ROOM_ILLUSTRATION_TONES.length];
}

export function createDefaultRoomRules(
  overrides: Partial<RoomRules> = {},
): RoomRules {
  return {
    isPrivate: false,
    allowGuests: false,
    microphone: false,
    camera: true,
    screenShare: true,
    recordingAllowed: true,
    ...overrides,
  };
}

export const ROOMS_DEMO_ROOMS: readonly RoomItem[] = [
  {
    id: "reception",
    name: "Reception",
    access: "public",
    illustrationTone: "blue",
    occupants: [
      {
        id: "maya-saleh",
        name: "Maya Saleh",
        initials: "MS",
        avatarClassName: "bg-sky-500",
      },
      {
        id: "aisha-salem",
        name: "Aisha Salem",
        initials: "AS",
        avatarClassName: "bg-teal-600",
      },
      {
        id: "sara-hassan",
        name: "Sara Hassan",
        initials: "SH",
        avatarClassName: "bg-violet-500",
      },
    ],
    rules: createDefaultRoomRules(),
  },
  {
    id: "studio-a",
    name: "Studio A",
    access: "public",
    illustrationTone: "violet",
    occupants: [
      {
        id: "paul-mensah",
        name: "Paul Mensah",
        initials: "PM",
        avatarClassName: "bg-rose-500",
      },
      {
        id: "maha-adel",
        name: "Maha Adel",
        initials: "MA",
        avatarClassName: "bg-teal-600",
      },
      {
        id: "lina-mansour",
        name: "Lina Mansour",
        initials: "LM",
        avatarClassName: "bg-amber-500",
      },
      {
        id: "eman-mahmoud",
        name: "Eman Mahmoud",
        initials: "EM",
        avatarClassName: "bg-emerald-600",
      },
    ],
    rules: createDefaultRoomRules(),
  },
  {
    id: "focus-room",
    name: "Focus room",
    access: "private",
    illustrationTone: "rose",
    occupants: [
      {
        id: "mona-tariq",
        name: "Mona Tariq",
        initials: "MT",
        avatarClassName: "bg-sky-500",
      },
    ],
    rules: createDefaultRoomRules({ isPrivate: true }),
  },
  {
    id: "lounge",
    name: "Lounge",
    access: "public",
    illustrationTone: "cyan",
    occupants: [
      {
        id: "farah-ali",
        name: "Farah Ali",
        initials: "FA",
        avatarClassName: "bg-amber-500",
      },
      {
        id: "ahmed-saeed",
        name: "Ahmed Saeed",
        initials: "AS",
        avatarClassName: "bg-teal-600",
      },
    ],
    rules: createDefaultRoomRules({ microphone: true }),
  },
  {
    id: "mentor-desks",
    name: "Mentor desks",
    access: "members",
    illustrationTone: "amber",
    occupants: [
      {
        id: "salma-sayed",
        name: "Salma Sayed",
        initials: "SS",
        avatarClassName: "bg-rose-500",
      },
      {
        id: "amal-saleh",
        name: "Amal Saleh",
        initials: "AS",
        avatarClassName: "bg-teal-600",
      },
      {
        id: "sami-haddad",
        name: "Sami Haddad",
        initials: "SH",
        avatarClassName: "bg-violet-500",
      },
    ],
    rules: createDefaultRoomRules(),
  },
  {
    id: "guest-booth",
    name: "Guest booth",
    access: "guests",
    illustrationTone: "emerald",
    occupants: [],
    rules: createDefaultRoomRules({ allowGuests: true }),
  },
];
