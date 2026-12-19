export const ACCESS_LINK_TYPES = [
  "Private workspace",
  "Public guest",
  "Member invite",
  "Passwordless",
] as const;

export type AccessLinkType = (typeof ACCESS_LINK_TYPES)[number];
export type AccessLinkStatus = "Active" | "Used" | "Expired" | "Revoked";

export interface AccessLink {
  id: string;
  url: string;
  type: AccessLinkType;
  destination: string;
  expiresAt: string | null;
  usage: number;
  usageLimit: number | null;
  status: AccessLinkStatus;
  createdAt: string;
  requiresApproval: boolean;
  targetIdentity?: string;
  permissions?: { microphone: boolean; camera: boolean; screenShare: boolean; chat: boolean };
}

export const ACCESS_LINK_STORAGE_KEY = "cirvo.access-links.demo.v1";
export const INITIAL_REVOKED_LINK_COUNT = 4;

export const INITIAL_ACCESS_LINKS: AccessLink[] = [
  {
    id: "link-1",
    url: "https://cirvo.app/w/masar-hq",
    type: "Private workspace",
    destination: "Masar HQ",
    expiresAt: null,
    usage: 0,
    usageLimit: null,
    status: "Active",
    createdAt: "2026-11-20T09:00:00.000Z",
    requiresApproval: false,
  },
  {
    id: "link-2",
    url: "https://cirvo.app/g/open-day",
    type: "Public guest",
    destination: "Guest booth",
    expiresAt: "2026-12-08",
    usage: 7,
    usageLimit: 20,
    status: "Active",
    createdAt: "2026-11-22T10:30:00.000Z",
    requiresApproval: true,
  },
  {
    id: "link-3",
    url: "https://cirvo.app/i/8f2k-member",
    type: "Member invite",
    destination: "Backend team",
    expiresAt: "2026-12-05",
    usage: 0,
    usageLimit: 1,
    status: "Active",
    createdAt: "2026-11-23T12:00:00.000Z",
    requiresApproval: false,
  },
  {
    id: "link-4",
    url: "https://cirvo.app/p/x91-passwordless",
    type: "Passwordless",
    destination: "Studio A",
    expiresAt: "15 minutes",
    usage: 1,
    usageLimit: 1,
    status: "Used",
    createdAt: "2026-11-24T08:00:00.000Z",
    requiresApproval: false,
  },
  {
    id: "link-5",
    url: "https://cirvo.app/g/nov-demo",
    type: "Public guest",
    destination: "Reception",
    expiresAt: "2026-11-28",
    usage: 20,
    usageLimit: 20,
    status: "Expired",
    createdAt: "2026-11-18T08:00:00.000Z",
    requiresApproval: false,
  },
];

export function getInitialAccessLinks(): AccessLink[] {
  return INITIAL_ACCESS_LINKS.map((link) => ({ ...link }));
}
