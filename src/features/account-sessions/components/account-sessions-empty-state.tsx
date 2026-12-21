"use client";

import { MonitorSmartphone, RefreshCw } from "lucide-react";

import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface AccountSessionsEmptyStateProps {
  onRefresh: () => void;
  isRefreshing: boolean;
}

export function AccountSessionsEmptyState({
  onRefresh,
  isRefreshing,
}: AccountSessionsEmptyStateProps) {
  return (
    <section
      aria-labelledby="account-sessions-empty-title"
      className="rounded-2xl border border-border bg-card p-6 text-center sm:p-10"
    >
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <MonitorSmartphone aria-hidden="true" className="size-6" />
      </div>

      <h2
        id="account-sessions-empty-title"
        className="mt-4 text-base font-semibold tracking-tight text-foreground"
      >
        No active sessions to show
      </h2>

      <p className="body-sm-regular mx-auto mt-1.5 max-w-md text-muted-foreground">
        Sessions appear here after you sign in on a browser or device. Refresh
        to check again.
      </p>

      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        aria-busy={isRefreshing}
        className={cn(
          "body-sm-medium mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-transparent px-4 text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-60",
          FOCUS_RING_CLASSES,
        )}
      >
        <RefreshCw
          aria-hidden="true"
          className={cn("size-4", isRefreshing && "animate-spin")}
        />
        {isRefreshing ? "Refreshing…" : "Refresh"}
      </button>
    </section>
  );
}
