import type { WorkspaceRecord } from "@/features/workspaces/api/workspaces-api";

/**
 * Demonstration data only.
 *
 * These workspaces and rooms are static mock fixtures for isolated demo
 * sessions. They do not represent live organization records.
 */
export const WORKSPACES_DEMO_ORGANIZATION_NAME = "Masar HQ";

export const WORKSPACES_DEMO_MEMBERS: ReadonlyArray<{
  id: string;
  name: string;
}> = [
  { id: "demo-member-1", name: "Maya Saleh" },
  { id: "demo-member-2", name: "Omar Haddad" },
  { id: "demo-member-3", name: "Aisha Salem" },
];

export const WORKSPACES_DEMO_WORKSPACES: readonly WorkspaceRecord[] = [
  {
    id: "demo-workspace-hq",
    name: "Masar HQ",
    map: {
      width: 24,
      height: 16,
      spawn: { x: 3, y: 4 },
      obstacles: [
        { x: 8, y: 4, w: 4, h: 1 },
        { x: 14, y: 9, w: 1, h: 4 },
      ],
      theme: "midnight",
      furniture: [
        { kind: "desk", x: 5, y: 6, w: 2, h: 1, rotated: false, solid: true },
        { kind: "plant", x: 2, y: 2, rotated: false, solid: true },
      ],
    },
    rooms: [
      {
        id: "demo-room-reception",
        name: "Reception",
        privacy: "public",
        guests_allowed: true,
        bounds: { x: 1, y: 1, w: 6, h: 5 },
        floor: "ground",
        microphone_allowed: true,
        camera_allowed: true,
        screen_share_allowed: false,
        recording_allowed: false,
        members: [],
        created_at: "2026-12-20T09:00:00Z",
      },
      {
        id: "demo-room-studio-a",
        name: "Studio A",
        privacy: "public",
        guests_allowed: false,
        bounds: { x: 9, y: 1, w: 8, h: 6 },
        floor: "first",
        microphone_allowed: true,
        camera_allowed: true,
        screen_share_allowed: true,
        recording_allowed: true,
        members: [],
        created_at: "2026-12-20T09:05:00Z",
      },
      {
        id: "demo-room-focus",
        name: "Focus room",
        privacy: "private",
        guests_allowed: false,
        bounds: { x: 18, y: 2, w: 4, h: 4 },
        floor: "first",
        microphone_allowed: false,
        camera_allowed: true,
        screen_share_allowed: true,
        recording_allowed: false,
        members: [
          { id: "demo-member-1", name: "Maya Saleh" },
          { id: "demo-member-2", name: "Omar Haddad" },
        ],
        created_at: "2026-12-20T09:10:00Z",
      },
    ],
    created_at: "2026-12-18T10:00:00Z",
    updated_at: "2026-12-20T09:10:00Z",
  },
  {
    id: "demo-workspace-annex",
    name: "Masar Annex",
    map: {
      width: 16,
      height: 12,
      spawn: { x: 2, y: 2 },
      obstacles: [{ x: 6, y: 6, w: 3, h: 1 }],
      theme: "daylight",
      furniture: [{ kind: "desk", x: 3, y: 4, rotated: false, solid: true }],
    },
    rooms: [
      {
        id: "demo-room-lounge",
        name: "Lounge",
        privacy: "public",
        guests_allowed: true,
        bounds: { x: 1, y: 1, w: 5, h: 4 },
        floor: "ground",
        microphone_allowed: true,
        camera_allowed: false,
        screen_share_allowed: false,
        recording_allowed: false,
        members: [],
        created_at: "2026-12-19T12:00:00Z",
      },
    ],
    created_at: "2026-12-19T11:30:00Z",
    updated_at: "2026-12-19T12:00:00Z",
  },
];
