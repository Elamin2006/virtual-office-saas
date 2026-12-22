import type { MemberRecord } from "@/features/members/api/members-api";
import { getMemberName } from "@/features/members/lib/member-display";
import type { RoomIllustrationTone } from "@/features/rooms/data/rooms-mock";
import type {
  RoomPrivacy,
  WorkspaceMap,
  WorkspaceRecord,
  WorkspaceRect,
  WorkspaceRoom,
  WorkspacesListResult,
  WorkspacesPaginationMeta,
} from "@/features/workspaces/api/workspaces-api";
import { isApiError } from "@/lib/api/errors";

export const ROOM_PRIVACY_LABELS: Record<RoomPrivacy, string> = {
  public: "Public",
  private: "Private",
};

export const ROOM_PRIVACY_OPTIONS: ReadonlyArray<{
  value: RoomPrivacy;
  label: string;
}> = [
  { value: "public", label: "Public" },
  { value: "private", label: "Private, invite only" },
];

export function getWorkspaceName(workspace: WorkspaceRecord): string {
  const name = workspace.name.trim();

  return name.length > 0 ? name : "Untitled workspace";
}

export function getRoomName(room: WorkspaceRoom): string {
  const name = room.name.trim();

  return name.length > 0 ? name : "Untitled room";
}

export function getOrganizationMemberLabel(member: MemberRecord): string {
  return getMemberName(member);
}

const ROOM_ILLUSTRATION_TONES: readonly RoomIllustrationTone[] = [
  "blue",
  "violet",
  "rose",
  "cyan",
  "amber",
  "emerald",
];

export function getRoomIllustrationTone(room: WorkspaceRoom): RoomIllustrationTone {
  const seed = `${room.id}:${room.name}`;
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash + seed.charCodeAt(index)) % ROOM_ILLUSTRATION_TONES.length;
  }

  return ROOM_ILLUSTRATION_TONES[hash] ?? ROOM_ILLUSTRATION_TONES[0];
}

export function getRoomPrivacyLabel(privacy: RoomPrivacy): string {
  return ROOM_PRIVACY_LABELS[privacy] ?? "Public";
}

export function getRoomMembersLabel(room: WorkspaceRoom): string[] {
  return (room.members ?? [])
    .map((member) => member.name.trim())
    .filter((name) => name.length > 0);
}

export function formatRoomBounds(bounds: WorkspaceRect): string {
  return `${bounds.w} × ${bounds.h} tiles at (${bounds.x}, ${bounds.y})`;
}

export function formatMapDimensions(map: WorkspaceMap): string {
  return `${map.width} × ${map.height} tiles`;
}

export function getWorkspaceRooms(workspace: WorkspaceRecord): WorkspaceRoom[] {
  return Array.isArray(workspace.rooms) ? workspace.rooms : [];
}

export function formatWorkspaceDateTime(
  value: string | null | undefined,
  timeZone?: string | null,
): string | null {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  };

  if (timeZone) {
    try {
      return new Intl.DateTimeFormat("en-US", {
        ...options,
        timeZone,
      }).format(date);
    } catch {
      // Fall back to the browser timezone when the IANA name is invalid.
    }
  }

  return new Intl.DateTimeFormat("en-US", options).format(date);
}

export function formatWorkspacesRange(
  meta: WorkspacesPaginationMeta,
  itemCount: number,
): string {
  if (meta.total === 0) {
    return "No workspaces";
  }

  const noun = meta.total === 1 ? "workspace" : "workspaces";

  if (
    typeof meta.from === "number" &&
    typeof meta.to === "number" &&
    meta.from <= meta.to
  ) {
    return `Showing ${meta.from}–${meta.to} of ${meta.total} ${noun}`;
  }

  if (itemCount > 0) {
    return `Showing ${itemCount} of ${meta.total} ${noun}`;
  }

  return `${meta.total} ${noun}`;
}

export function formatWorkspacesSummary(
  result: Pick<WorkspacesListResult, "meta">,
): string {
  const total = result.meta.total;

  return `${total} ${total === 1 ? "workspace" : "workspaces"}`;
}

export function getWorkspacesLoadErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to view organization workspaces.";
    }

    if (error.status === 403) {
      return "You do not have permission to view this organization's workspaces.";
    }

    if (error.status === 404) {
      return "This organization or workspace could not be found, or it is no longer available to your account.";
    }

    if (error.status === 422) {
      return "The workspace request was not valid. Refresh and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return "We couldn't load workspaces. Check your connection and try again.";
}

export function getWorkspacesActionErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to continue.";
    }

    if (error.status === 403) {
      return "You do not have permission to manage workspaces.";
    }

    if (error.status === 404) {
      return "That workspace could not be found. Refresh the list and try again.";
    }

    if (error.status === 422) {
      const firstFieldError = Object.values(error.errors)[0]?.[0];

      if (firstFieldError) {
        return firstFieldError;
      }

      if (error.message.trim().length > 0) {
        return error.message;
      }
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return fallback;
}

export function getRoomsLoadErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to view workspace rooms.";
    }

    if (error.status === 403) {
      return "You do not have permission to view this workspace's rooms.";
    }

    if (error.status === 404) {
      return "That workspace could not be found. Choose another workspace and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return "We couldn't load rooms. Check your connection and try again.";
}

export function getRoomActionErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to continue.";
    }

    if (error.status === 403) {
      return "You do not have permission to manage rooms.";
    }

    if (error.status === 404) {
      return "That room or workspace could not be found. Refresh and try again.";
    }

    if (error.status === 422) {
      const firstFieldError = Object.values(error.errors)[0]?.[0];

      if (firstFieldError) {
        return firstFieldError;
      }

      if (error.message.trim().length > 0) {
        return error.message;
      }
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return fallback;
}
