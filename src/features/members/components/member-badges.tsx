import { MEMBERSHIP_STATUS_LABELS, ORG_ROLE_LABELS } from "@/features/auth/lib/membership";
import type { MembershipStatus, OrgRole } from "@/features/auth/types/auth";
import {
  MEMBERSHIP_STATUS_BADGE_CLASSES,
  ROLE_BADGE_CLASSES,
} from "@/features/profile/lib/profile-display";
import { cn } from "@/lib/utils";

interface MemberRoleBadgeProps {
  role: OrgRole;
  className?: string;
}

export function MemberRoleBadge({ role, className }: MemberRoleBadgeProps) {
  return (
    <span
      className={cn(
        "body-xs-medium inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 whitespace-nowrap",
        ROLE_BADGE_CLASSES[role],
        className,
      )}
    >
      {ORG_ROLE_LABELS[role]}
    </span>
  );
}

interface MemberStatusBadgeProps {
  status: MembershipStatus;
  className?: string;
}

export function MemberStatusBadge({
  status,
  className,
}: MemberStatusBadgeProps) {
  return (
    <span
      className={cn(
        "body-xs-medium inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 whitespace-nowrap",
        MEMBERSHIP_STATUS_BADGE_CLASSES[status],
        className,
      )}
    >
      {MEMBERSHIP_STATUS_LABELS[status]}
    </span>
  );
}
