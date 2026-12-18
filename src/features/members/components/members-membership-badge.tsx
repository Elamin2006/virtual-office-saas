import {
  MEMBER_MEMBERSHIP_META,
  type MemberMembership,
} from "@/features/members/data/members-mock";
import { cn } from "@/lib/utils";

interface MembersMembershipBadgeProps {
  membership: MemberMembership;
  className?: string;
}

export function MembersMembershipBadge({
  membership,
  className,
}: MembersMembershipBadgeProps) {
  const meta = MEMBER_MEMBERSHIP_META[membership];

  return (
    <span
      className={cn(
        "body-xs-medium inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 whitespace-nowrap",
        meta.badgeClassName,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", meta.dotClassName)}
      />

      {meta.label}
    </span>
  );
}
