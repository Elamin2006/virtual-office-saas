import { ShieldCheck } from "lucide-react";

import { SessionDetail } from "@/features/account-sessions/components/session-detail";
import { SessionDeviceIcon } from "@/features/account-sessions/components/session-device-icon";
import { formatSessionLastActive } from "@/features/account-sessions/utils/format-session-time";
import {
  getSessionDevice,
  getSessionDeviceLabel,
} from "@/features/account-sessions/utils/session-device";
import type { AuthSession } from "@/features/auth/types/auth";

interface CurrentSessionCardProps {
  session: AuthSession;
}

/**
 * Highlights the server-confirmed current session. This card intentionally has
 * no revoke action so the current device cannot be signed out by accident.
 */
export function CurrentSessionCard({ session }: CurrentSessionCardProps) {
  const device = getSessionDevice(session);
  const deviceLabel = getSessionDeviceLabel(device);
  const lastActive = formatSessionLastActive(session.last_active_at);
  const ipAddress = session.ip_address?.trim() || null;

  return (
    <section
      aria-labelledby="current-session-title"
      className="rounded-2xl border border-[var(--action-primary-default)]/30 bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3.5">
          <SessionDeviceIcon
            kind={device.kind}
            className="bg-[var(--form-focus-shadow)] text-[var(--action-primary-default)] dark:bg-violet-500/20 dark:text-violet-200"
          />

          <div className="min-w-0">
            <p className="body-xs-medium uppercase tracking-wide text-[var(--action-primary-default)] dark:text-violet-200">
              Current session
            </p>

            <h2
              id="current-session-title"
              className="body-lg-medium mt-0.5 font-semibold break-words text-foreground"
            >
              {deviceLabel}
            </h2>
          </div>
        </div>

        <span className="body-xs-medium inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--form-focus-shadow)] px-2.5 py-1 text-[var(--action-primary-default)] dark:bg-violet-500/20 dark:text-violet-200">
          <ShieldCheck aria-hidden="true" className="size-3.5" />
          This device
        </span>
      </div>

      <dl className="mt-5 grid gap-x-6 gap-y-4 border-t border-border pt-4 sm:grid-cols-2 lg:grid-cols-4">
        <SessionDetail label="Browser">
          {device.browser ?? "Not reported"}
        </SessionDetail>

        <SessionDetail label="Operating system">
          {device.operatingSystem ?? "Not reported"}
        </SessionDetail>

        {ipAddress ? (
          <SessionDetail label="IP address">{ipAddress}</SessionDetail>
        ) : null}

        <SessionDetail label="Last activity">
          {lastActive ? (
            <time dateTime={lastActive.iso}>{lastActive.label}</time>
          ) : (
            "Not reported"
          )}
        </SessionDetail>
      </dl>
    </section>
  );
}
