import {
  Monitor,
  MonitorSmartphone,
  Smartphone,
  Tablet,
  type LucideIcon,
} from "lucide-react";

import type { SessionDeviceKind } from "@/features/account-sessions/utils/session-device";
import { cn } from "@/lib/utils";

const DEVICE_ICONS: Record<SessionDeviceKind, LucideIcon> = {
  desktop: Monitor,
  mobile: Smartphone,
  tablet: Tablet,
  unknown: MonitorSmartphone,
};

interface SessionDeviceIconProps {
  kind: SessionDeviceKind;
  className?: string;
  iconClassName?: string;
}

export function SessionDeviceIcon({
  kind,
  className,
  iconClassName,
}: SessionDeviceIconProps) {
  const Icon = DEVICE_ICONS[kind];

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-xl",
        className,
      )}
    >
      <Icon
        className={cn("size-5", iconClassName)}
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </span>
  );
}
