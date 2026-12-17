import { cn } from "@/lib/utils";

type MessagesAvatarSize = "sm" | "md";

interface MessagesAvatarProps {
  initials: string;
  className?: string;
  size?: MessagesAvatarSize;
}

const SIZE_CLASSES: Record<MessagesAvatarSize, string> = {
  sm: "size-7",
  md: "size-8",
};

export function MessagesAvatar({
  initials,
  className,
  size = "md",
}: MessagesAvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "body-xs-medium inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white",
        SIZE_CLASSES[size],
        className,
      )}
    >
      {initials}
    </span>
  );
}
