import { LogOut } from "lucide-react";

import { SessionDeviceIcon } from "@/features/account-sessions/components/session-device-icon";
import { formatSessionLastActive } from "@/features/account-sessions/utils/format-session-time";
import {
  getSessionDevice,
  getSessionDeviceLabel,
} from "@/features/account-sessions/utils/session-device";
import type { AuthSession } from "@/features/auth/types/auth";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface SessionCardProps {
  session: AuthSession;
  onRevoke: (session: AuthSession) => void;
}

export function SessionCard({ session, onRevoke }: SessionCardProps) {
  const device = getSessionDevice(session);
  const deviceLabel = getSessionDeviceLabel(device);
  const lastActive = formatSessionLastActive(session.last_active_at);
  const ipAddress = session.ip_address?.trim() || null;

  return (
    <li className="flex flex-col gap-4 rounded-xl border border-border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-3.5">
        <SessionDeviceIcon
          kind={device.kind}
          className="size-10 rounded-lg border border-border bg-card text-muted-foreground"
        />

        <div className="min-w-0">
          <h3
            className="body-md-medium font-semibold break-words text-foreground"
            title={session.user_agent ?? undefined}
          >
            {deviceLabel}
          </h3>

          <dl className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1">
            {ipAddress ? (
              <div className="flex min-w-0 items-baseline gap-1.5">
                <dt className="body-xs-regular text-muted-foreground">
                  IP address
                </dt>

                <dd className="body-xs-medium break-all text-foreground">
                  {ipAddress}
                </dd>
              </div>
            ) : null}

            <div className="flex min-w-0 items-baseline gap-1.5">
              <dt className="body-xs-regular text-muted-foreground">
                Last activity
              </dt>

              <dd className="body-xs-medium text-foreground">
                {lastActive ? (
                  <time dateTime={lastActive.iso}>{lastActive.label}</time>
                ) : (
                  "Not reported"
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onRevoke(session)}
        aria-label={`Revoke session for ${deviceLabel}`}
        aria-haspopup="dialog"
        className={cn(
          "body-sm-medium inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-lg border border-destructive/40 bg-transparent px-4 text-destructive transition-colors hover:bg-destructive/10 sm:w-auto",
          FOCUS_RING_CLASSES,
        )}
      >
        <LogOut aria-hidden="true" className="size-4" />
        Revoke
      </button>
    </li>
  );
}
