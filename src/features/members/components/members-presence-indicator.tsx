import {
  MEMBER_PRESENCE_META,
  type MemberPresence,
} from "@/features/members/data/members-mock";
import { cn } from "@/lib/utils";

interface MembersPresenceIndicatorProps {
  presence: MemberPresence;
  className?: string;
}

export function MembersPresenceIndicator({
  presence,
  className,
}: MembersPresenceIndicatorProps) {
  const meta = MEMBER_PRESENCE_META[presence];

  return (
    <span
      className={cn(
        "body-sm-regular inline-flex items-center gap-2 whitespace-nowrap text-foreground",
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
