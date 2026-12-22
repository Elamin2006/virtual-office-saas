"use client";

import { useId } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { RecordingsOutlineButton } from "@/features/recordings/components/recordings-outline-button";
import type {
  DriveConnectionState,
  DriveConnectionStatus,
} from "@/features/recordings/data/recordings-mock";
import { cn } from "@/lib/utils";

interface DriveConnectionCardProps {
  connection: DriveConnectionState;
  isConnecting?: boolean;
  isDisconnecting?: boolean;
  onChangeFolder: () => void;
  onDisconnect: () => void;
  onReconnect: () => void;
}

export function DriveConnectionCard({
  connection,
  isConnecting = false,
  isDisconnecting = false,
  onChangeFolder,
  onDisconnect,
  onReconnect,
}: DriveConnectionCardProps) {
  const titleId = useId();

  const isConnected = connection.status === "connected";
  const isBusy = isConnecting || isDisconnecting;

  return (
    <section
      aria-labelledby={titleId}
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 items-start gap-4 sm:items-center">
          <span
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF]"
          >
            <GoogleDriveIcon className="size-7" />
          </span>

          <div className="min-w-0">
            <h2
              id={titleId}
              className="body-md-medium font-semibold text-foreground"
            >
              {isConnected
                ? "Google Drive, connected"
                : "Google Drive, disconnected"}
            </h2>

            {isConnected ? (
              <p className="body-sm-regular mt-0.5 text-muted-foreground wrap-break-word">
                <span>{connection.accountEmail}</span>{" "}
                <ArrowRight
                  aria-hidden="true"
                  className="mx-0.5 inline size-3.5 align-[-2px]"
                  strokeWidth={1.75}
                />{" "}
                {connection.folderUrl ? (
                  <a
                    href={connection.folderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {connection.folderPath}
                  </a>
                ) : (
                  <span>{connection.folderPath}</span>
                )}
              </p>
            ) : (
              <p className="body-sm-regular mt-0.5 text-muted-foreground">
                New recordings will wait as Pending until you reconnect.
              </p>
            )}

            {connection.lastError ? (
              <p className="body-xs-regular mt-1 break-words text-destructive">
                Last error: {connection.lastError}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <DriveConnectionBadge status={connection.status} />

          {isConnected ? (
            <>
              <RecordingsOutlineButton
                onClick={onChangeFolder}
                disabled={isBusy}
              >
                Change folder
              </RecordingsOutlineButton>

              <RecordingsOutlineButton
                onClick={onDisconnect}
                disabled={isBusy}
              >
                Disconnect
              </RecordingsOutlineButton>
            </>
          ) : (
            <Button
              type="button"
              size="48"
              onClick={onReconnect}
              disabled={isBusy}
              aria-busy={isConnecting}
              className="h-10! w-auto! rounded-lg px-4 text-sm! font-medium!"
            >
              {isConnecting ? "Redirecting…" : "Reconnect Drive"}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

interface DriveConnectionBadgeProps {
  status: DriveConnectionStatus;
}

function DriveConnectionBadge({ status }: DriveConnectionBadgeProps) {
  const isConnected = status === "connected";

  return (
    <span
      className={cn(
        "body-xs-medium inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 whitespace-nowrap",
        isConnected
          ? "bg-[#E8F4EF] text-[#0F7B54]"
          : "bg-muted text-muted-foreground",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          isConnected ? "bg-[#0F7B54]" : "bg-slate-400",
        )}
      />

      {isConnected ? "Connected" : "Disconnected"}
    </span>
  );
}

interface GoogleDriveIconProps {
  className?: string;
}

function GoogleDriveIcon({ className }: GoogleDriveIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 87.3 78"
      fill="none"
      className={className}
    >
      <path
        d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z"
        fill="#1D4ED8"
      />
      <path
        d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z"
        fill="#60A5FA"
      />
      <path
        d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z"
        fill="#2563EB"
      />
      <path
        d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z"
        fill="#93C5FD"
      />
      <path
        d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"
        fill="#3B82F6"
      />
      <path
        d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z"
        fill="#1E40AF"
      />
    </svg>
  );
}
