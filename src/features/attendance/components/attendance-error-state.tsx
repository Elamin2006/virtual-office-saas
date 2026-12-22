"use client";

import { CircleAlert, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useId } from "react";

import { PATHS } from "@/lib/paths";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface AttendanceErrorStateProps {
  title: string;
  message: string;
  onRetry?: () => void;
  isRetrying?: boolean;
  isUnauthorized?: boolean;
}

export function AttendanceErrorState({
  title,
  message,
  onRetry,
  isRetrying = false,
  isUnauthorized = false,
}: AttendanceErrorStateProps) {
  const titleId = useId();

  return (
    <section
      role="alert"
      aria-labelledby={titleId}
      className="rounded-2xl border border-destructive/30 bg-card p-6 text-center sm:p-10"
    >
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <CircleAlert aria-hidden="true" className="size-6" />
      </div>

      <h2
        id={titleId}
        className="mt-4 text-base font-semibold tracking-tight text-foreground"
      >
        {title}
      </h2>

      <p className="body-sm-regular mx-auto mt-1.5 max-w-md text-muted-foreground">
        {message}
      </p>

      {isUnauthorized ? (
        <Link
          href={PATHS.login}
          className={cn(
            "button-base button-primary button-size-40 mt-5 w-auto! rounded-lg px-5",
            FOCUS_RING_CLASSES,
          )}
        >
          Sign in again
        </Link>
      ) : onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          aria-busy={isRetrying}
          className={cn(
            "body-sm-medium mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-transparent px-4 text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-60",
            FOCUS_RING_CLASSES,
          )}
        >
          <RefreshCw
            aria-hidden="true"
            className={cn("size-4", isRetrying && "animate-spin")}
          />
          {isRetrying ? "Trying again…" : "Try again"}
        </button>
      ) : null}
    </section>
  );
}
