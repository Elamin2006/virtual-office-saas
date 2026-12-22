import type {
  MembersListResult,
  MemberRecord,
} from "@/features/members/api/members-api";
import { getDisplayInitials } from "@/features/profile/lib/profile-display";
import { isApiError } from "@/lib/api/errors";

const MEMBER_AVATAR_CLASSES = [
  "bg-violet-500",
  "bg-blue-500",
  "bg-sky-500",
  "bg-amber-500",
  "bg-emerald-600",
  "bg-teal-600",
  "bg-pink-500",
  "bg-indigo-500",
  "bg-orange-600",
  "bg-red-600",
] as const;

export function getMemberName(member: MemberRecord): string {
  const name = member.user?.name?.trim();

  return name && name.length > 0 ? name : "Unnamed member";
}

export function getMemberPhone(member: MemberRecord): string {
  const phone = member.user?.phone?.trim();

  return phone && phone.length > 0 ? phone : "—";
}

export function getMemberInitials(member: MemberRecord): string {
  return getDisplayInitials(getMemberName(member));
}

export function getMemberAvatarClass(member: MemberRecord): string {
  const seed = `${member.id}:${getMemberName(member)}`;
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash + seed.charCodeAt(index)) % MEMBER_AVATAR_CLASSES.length;
  }

  return MEMBER_AVATAR_CLASSES[hash] ?? MEMBER_AVATAR_CLASSES[0];
}

export function getMemberTeamNames(member: MemberRecord): string[] {
  return (member.teams ?? [])
    .map((team) => team.name.trim())
    .filter((name) => name.length > 0);
}

export function formatMemberDateTime(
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

export function formatMemberDate(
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

export function formatMembersRange(
  result: Pick<MembersListResult, "meta">,
  itemCount: number,
): string {
  const { meta } = result;

  if (meta.total === 0) {
    return "No members";
  }

  if (
    typeof meta.from === "number" &&
    typeof meta.to === "number" &&
    meta.from <= meta.to
  ) {
    return `Showing ${meta.from}–${meta.to} of ${meta.total} ${
      meta.total === 1 ? "member" : "members"
    }`;
  }

  if (itemCount > 0) {
    return `Showing ${itemCount} of ${meta.total} ${
      meta.total === 1 ? "member" : "members"
    }`;
  }

  return `${meta.total} ${meta.total === 1 ? "member" : "members"}`;
}

export function getMembersLoadErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to view your organization's members.";
    }

    if (error.status === 403) {
      return "You do not have permission to view or manage organization members. Only organization admins can access this list.";
    }

    if (error.status === 404) {
      return "This organization could not be found, or it is no longer available to your account.";
    }

    if (error.status === 422) {
      return "The member filters are not valid. Reset the filters and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return "We couldn't load organization members. Check your connection and try again.";
}

export function getMemberActionErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to continue.";
    }

    if (error.status === 403) {
      return "You do not have permission to manage organization members.";
    }

    if (error.status === 404) {
      return "That member could not be found. Refresh the list and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return fallback;
}
