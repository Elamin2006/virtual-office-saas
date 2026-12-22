"use client";

import { CircleAlert, Inbox, RefreshCw } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface DashboardErrorStateProps {
  title: string;
  message: string;
  onRetry?: () => void;
  isRetrying?: boolean;
  compact?: boolean;
  className?: string;
}

export function DashboardErrorState({
  title,
  message,
  onRetry,
  isRetrying = false,
  compact = false,
  className,
}: DashboardErrorStateProps) {
  if (compact) {
    return (
      <div
        role="alert"
        className={cn(
          "rounded-xl border border-destructive/30 bg-destructive/5 p-4",
          className,
        )}
      >
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <CircleAlert aria-hidden="true" className="size-4" />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">{title}</p>

            <p className="body-xs-regular mt-0.5 text-muted-foreground">
              {message}
            </p>

            {onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                disabled={isRetrying}
                aria-busy={isRetrying}
                className={cn(
                  "body-xs-medium mt-3 inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3 text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-60",
                  FOCUS_RING_CLASSES,
                )}
              >
                <RefreshCw
                  aria-hidden="true"
                  className={cn("size-3.5", isRetrying && "animate-spin")}
                />
                {isRetrying ? "Trying again…" : "Try again"}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      role="alert"
      className={cn(
        "rounded-2xl border border-destructive/30 bg-card p-6 text-center sm:p-10",
        className,
      )}
    >
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <CircleAlert aria-hidden="true" className="size-6" />
      </div>

      <h2 className="mt-4 text-base font-semibold tracking-tight text-foreground">
        {title}
      </h2>

      <p className="body-sm-regular mx-auto mt-1.5 max-w-md text-muted-foreground">
        {message}
      </p>

      {onRetry ? (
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

interface DashboardEmptyStateProps {
  message: string;
  className?: string;
}

export function DashboardEmptyState({
  message,
  className,
}: DashboardEmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-xl bg-muted/60 px-4 py-6 text-center",
        className,
      )}
    >
      <Inbox aria-hidden="true" className="size-5 text-muted-foreground" />

      <p className="body-sm-regular text-muted-foreground">{message}</p>
    </div>
  );
}

interface DashboardListSkeletonProps {
  rows?: number;
  className?: string;
}

export function DashboardListSkeleton({
  rows = 3,
  className,
}: DashboardListSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("space-y-3", className)}
    >
      {Array.from({ length: rows }, (_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-lg py-1"
        >
          <Skeleton className="size-10 shrink-0 rounded-full" />

          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-32 max-w-full" />
            <Skeleton className="h-3 w-48 max-w-full" />
          </div>

          <Skeleton className="h-2 w-2 shrink-0 rounded-full" />
        </div>
      ))}
    </div>
  );
}

interface DashboardBannerSkeletonProps {
  className?: string;
}

export function DashboardBannerSkeleton({
  className,
}: DashboardBannerSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-2xl border border-border bg-card px-6 py-6 sm:px-8",
        className,
      )}
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="w-full space-y-2.5">
          <Skeleton className="h-4 w-52 max-w-full" />
          <Skeleton className="h-7 w-80 max-w-full" />
          <Skeleton className="h-4 w-44 max-w-full" />
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <Skeleton className="h-10 w-28 rounded-lg" />
          <Skeleton className="h-10 w-32 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

interface DashboardStatSkeletonProps {
  className?: string;
}

export function DashboardStatSkeleton({ className }: DashboardStatSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex min-h-26 min-w-0 flex-col justify-center gap-2 rounded-2xl border border-border bg-card px-5 py-4",
        className,
      )}
    >
      <Skeleton className="h-3.5 w-36 max-w-full" />
      <Skeleton className="h-8 w-16" />
      <Skeleton className="h-3 w-28 max-w-full" />
    </div>
  );
}
