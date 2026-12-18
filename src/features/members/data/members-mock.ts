/**
 * Demonstration data only.
 *
 * These members, roles, presence states, and membership statuses are static
 * mock fixtures used to exercise the Members UI. Presence here is a static
 * demo label — it is not live presence and is unrelated to attendance records.
 * Role changes and session revocation require the server.
 */

export const MEMBER_TEAMS = ["Frontend", "Backend", "UI/UX"] as const;

export type MemberTeam = (typeof MEMBER_TEAMS)[number];

export const MEMBER_ROLES = ["Mentor", "Student"] as const;

export type MemberRole = (typeof MEMBER_ROLES)[number];

export const MEMBER_PRESENCES = [
  "online",
  "away",
  "offline",
  "in_meeting",
] as const;

export type MemberPresence = (typeof MEMBER_PRESENCES)[number];

export const MEMBER_MEMBERSHIPS = ["active", "invite_pending"] as const;

export type MemberMembership = (typeof MEMBER_MEMBERSHIPS)[number];

export const MEMBERS_ALL_VALUE = "all" as const;

export type MembersTeamFilterValue = typeof MEMBERS_ALL_VALUE | MemberTeam;

export const MEMBERS_TABS = [
  { value: "all", label: "All" },
  { value: "mentors", label: "Mentors" },
  { value: "students", label: "Students" },
  { value: "pending_invites", label: "Pending invites" },
] as const;

export type MembersTabValue = (typeof MEMBERS_TABS)[number]["value"];

/**
 * Demo summary copies the reference design. Replace it with the server's
 * organization member count once that endpoint exists.
 */
export const MEMBERS_SUMMARY_LABEL = "46 members across 3 teams";

export const MEMBERS_DEMO_ORGANIZATION_NAME = "Masar Bootcamp";

export interface MemberPresenceMeta {
  label: string;
  dotClassName: string;
}

export const MEMBER_PRESENCE_META: Record<MemberPresence, MemberPresenceMeta> = {
  online: {
    label: "Online",
    dotClassName: "bg-[#16A36A]",
  },
  away: {
    label: "Away",
    dotClassName: "bg-[#E0A11B]",
  },
  offline: {
    label: "Offline",
    dotClassName: "bg-[#94A0B2]",
  },
  in_meeting: {
    label: "In a meeting",
    dotClassName: "bg-[#E5484D]",
  },
};

export interface MemberMembershipMeta {
  label: string;
  badgeClassName: string;
  dotClassName: string;
}

export const MEMBER_MEMBERSHIP_META: Record<
  MemberMembership,
  MemberMembershipMeta
> = {
  active: {
    label: "Active",
    badgeClassName: "bg-[#EAF6EF] text-[#16794A]",
    dotClassName: "bg-[#16A36A]",
  },
  invite_pending: {
    label: "Invite pending",
    badgeClassName: "bg-[#EAF2FF] text-[#2F6FE4]",
    dotClassName: "bg-[#3B82F6]",
  },
};

export interface MemberRow {
  id: string;
  name: string;
  initials: string;
  avatarClassName: string;
  team: MemberTeam;
  phone: string;
  role: MemberRole;
  presence: MemberPresence;
  membership: MemberMembership;
}

export const MEMBERS_DEMO_ROWS: readonly MemberRow[] = [
  {
    id: "omar-haddad",
    name: "Omar Haddad",
    initials: "OH",
    avatarClassName: "bg-violet-500",
    team: "Frontend",
    phone: "+20 10 1000 2000",
    role: "Mentor",
    presence: "online",
    membership: "active",
  },
  {
    id: "sara-nabil",
    name: "Sara Nabil",
    initials: "SN",
    avatarClassName: "bg-blue-500",
    team: "Frontend",
    phone: "+20 10 1731 2397",
    role: "Student",
    presence: "online",
    membership: "active",
  },
  {
    id: "youssef-kamal",
    name: "Youssef Kamal",
    initials: "YK",
    avatarClassName: "bg-sky-500",
    team: "Backend",
    phone: "+20 10 2462 2794",
    role: "Student",
    presence: "away",
    membership: "active",
  },
  {
    id: "layla-mansour",
    name: "Layla Mansour",
    initials: "LM",
    avatarClassName: "bg-amber-500",
    team: "UI/UX",
    phone: "+20 10 3193 3191",
    role: "Mentor",
    presence: "offline",
    membership: "active",
  },
  {
    id: "karim-saeed",
    name: "Karim Saeed",
    initials: "KS",
    avatarClassName: "bg-red-600",
    team: "Backend",
    phone: "+20 10 3924 3588",
    role: "Student",
    presence: "online",
    membership: "active",
  },
  {
    id: "nour-hassan",
    name: "Nour Hassan",
    initials: "NH",
    avatarClassName: "bg-emerald-700",
    team: "UI/UX",
    phone: "+20 10 4655 3985",
    role: "Student",
    presence: "in_meeting",
    membership: "active",
  },
  {
    id: "hany-fathy",
    name: "Hany Fathy",
    initials: "HF",
    avatarClassName: "bg-pink-500",
    team: "Backend",
    phone: "+20 10 5386 4382",
    role: "Mentor",
    presence: "online",
    membership: "active",
  },
  {
    id: "mariam-tarek",
    name: "Mariam Tarek",
    initials: "MT",
    avatarClassName: "bg-violet-600",
    team: "Frontend",
    phone: "+20 10 6117 4779",
    role: "Student",
    presence: "offline",
    membership: "active",
  },
  {
    id: "ahmed-samir",
    name: "Ahmed Samir",
    initials: "AS",
    avatarClassName: "bg-teal-600",
    team: "Backend",
    phone: "+20 10 6848 5176",
    role: "Student",
    presence: "online",
    membership: "active",
  },
  {
    id: "farida-ali",
    name: "Farida Ali",
    initials: "FA",
    avatarClassName: "bg-orange-700",
    team: "UI/UX",
    phone: "+20 10 7579 5573",
    role: "Student",
    presence: "online",
    membership: "active",
  },
  {
    id: "ziad-morsy",
    name: "Ziad Morsy",
    initials: "ZM",
    avatarClassName: "bg-indigo-500",
    team: "Frontend",
    phone: "+20 10 8310 5970",
    role: "Student",
    presence: "away",
    membership: "invite_pending",
  },
  {
    id: "salma-reda",
    name: "Salma Reda",
    initials: "SR",
    avatarClassName: "bg-red-700",
    team: "Frontend",
    phone: "+20 10 41 6367",
    role: "Student",
    presence: "offline",
    membership: "active",
  },
];

export function isMemberRole(value: unknown): value is MemberRole {
  return MEMBER_ROLES.some((role) => role === value);
}
