export const VIRTUAL_OFFICE_ACCESS_LINK_TYPES = [
  "guest",
  "student",
  "mentor",
] as const;

export type VirtualOfficeAccessLinkType =
  (typeof VIRTUAL_OFFICE_ACCESS_LINK_TYPES)[number];

export const VIRTUAL_OFFICE_ACCESS_LINK_TYPE_OPTIONS: ReadonlyArray<{
  value: VirtualOfficeAccessLinkType;
  label: string;
}> = [
  { value: "guest", label: "Guest" },
  { value: "student", label: "Student" },
  { value: "mentor", label: "Mentor" },
];

export const VIRTUAL_OFFICE_ROOMS = [
  { id: "lobby", label: "Lobby" },
  { id: "studio-a", label: "Studio A" },
  { id: "lounge", label: "Lounge" },
  { id: "mentor-desks", label: "Mentor desks" },
  { id: "focus-room", label: "Focus room" },
] as const;

export type VirtualOfficeRoomId = (typeof VIRTUAL_OFFICE_ROOMS)[number]["id"];

export const VIRTUAL_OFFICE_ROOM_IDS = VIRTUAL_OFFICE_ROOMS.map(
  (room) => room.id,
) as readonly VirtualOfficeRoomId[];

export interface VirtualOfficeOnlineMember {
  id: string;
  name: string;
  location: string;
  initials: string;
  avatarClassName: string;
}

/**
 * Static UI demonstration data only.
 *
 * Replace these values with presence data from the backend once that endpoint
 * is available. No request is performed in this file.
 */
export const VIRTUAL_OFFICE_ONLINE_MEMBERS: readonly VirtualOfficeOnlineMember[] =
  [
    {
      id: "omar-haddad",
      name: "Omar Haddad",
      location: "Studio A",
      initials: "OH",
      avatarClassName: "bg-violet-500",
    },
    {
      id: "laila-mansour",
      name: "Laila Mansour",
      location: "Studio A",
      initials: "LM",
      avatarClassName: "bg-amber-700",
    },
    {
      id: "karim-saeed",
      name: "Karim Saeed",
      location: "Studio A",
      initials: "KS",
      avatarClassName: "bg-red-500",
    },
    {
      id: "nour-hassan",
      name: "Nour Hassan",
      location: "Studio A",
      initials: "NH",
      avatarClassName: "bg-teal-600",
    },
    {
      id: "ahmed-samir",
      name: "Ahmed Samir",
      location: "Lounge",
      initials: "AS",
      avatarClassName: "bg-orange-600",
    },
    {
      id: "farida-aly",
      name: "Farida Aly",
      location: "Lounge",
      initials: "FA",
      avatarClassName: "bg-indigo-600",
    },
    {
      id: "hany-fathy",
      name: "Hany Fathy",
      location: "Mentor desks",
      initials: "HF",
      avatarClassName: "bg-slate-500",
    },
    {
      id: "dina-fouad",
      name: "Dina Fouad",
      location: "Focus room",
      initials: "DF",
      avatarClassName: "bg-sky-600",
    },
  ];

export const VIRTUAL_OFFICE_ONLINE_COUNT = VIRTUAL_OFFICE_ONLINE_MEMBERS.length;

export const VIRTUAL_OFFICE_CURRENT_ROOM = "Lobby";

export const VIRTUAL_OFFICE_PEER_PARTICIPANT = {
  id: "tamer-gad",
  name: "Tamer gad",
  initials: "TG",
} as const;
