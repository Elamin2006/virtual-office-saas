import type {
  MembershipStatus,
  OrgRole,
  OrganizationStatus,
} from "@/features/auth/types/auth";

export const ORGANIZATION_STATUS_LABELS: Record<OrganizationStatus, string> = {
  active: "Active",
  suspended: "Suspended",
  pending: "Pending",
  rejected: "Rejected",
};

export const ROLE_BADGE_CLASSES: Record<OrgRole, string> = {
  admin:
    "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-200",
  mentor:
    "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-500/30 dark:bg-teal-500/15 dark:text-teal-200",
  student:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-200",
};

export const MEMBERSHIP_STATUS_BADGE_CLASSES: Record<
  MembershipStatus,
  string
> = {
  active:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200",
  invited:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-200",
  suspended:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200",
  deactivated:
    "border-border bg-muted text-muted-foreground",
};

export const ORGANIZATION_STATUS_BADGE_CLASSES: Record<
  OrganizationStatus,
  string
> = {
  active:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200",
  suspended:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200",
  pending:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-200",
  rejected:
    "border-destructive/30 bg-destructive/10 text-destructive dark:text-red-200",
};

export function getOrganizationStatusLabel(status: string): string {
  if (status in ORGANIZATION_STATUS_LABELS) {
    return ORGANIZATION_STATUS_LABELS[status as OrganizationStatus];
  }

  return status || "Unknown";
}

export function getOrganizationStatusBadgeClasses(status: string): string {
  if (status in ORGANIZATION_STATUS_BADGE_CLASSES) {
    return ORGANIZATION_STATUS_BADGE_CLASSES[status as OrganizationStatus];
  }

  return "border-border bg-muted text-muted-foreground";
}

export function formatProfileDate(value?: string | null): string | null {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function formatAttendancePercent(
  value?: number | null,
): string | null {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return null;
  }

  return `${value}%`;
}

export function getDisplayInitials(name: string): string {
  const nameParts = name.trim().split(/\s+/).filter(Boolean);

  if (nameParts.length === 0) {
    return "CU";
  }

  if (nameParts.length === 1) {
    return nameParts[0].slice(0, 2).toUpperCase();
  }

  const firstInitial = nameParts[0].charAt(0);
  const lastInitial = nameParts[nameParts.length - 1].charAt(0);

  return `${firstInitial}${lastInitial}`.toUpperCase();
}

export function getFirstName(name: string): string | null {
  const firstPart = name.trim().split(/\s+/).filter(Boolean)[0];

  return firstPart ?? null;
}

export function getTimeOfDayGreeting(date: Date = new Date()): string {
  const hour = date.getHours();

  if (hour < 12) {
    return "Good morning";
  }

  if (hour < 18) {
    return "Good afternoon";
  }

  return "Good evening";
}
