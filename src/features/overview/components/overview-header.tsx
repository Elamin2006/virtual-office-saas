"use client";

import { RefreshCw } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface OverviewTeamOption {
  id: string;
  label: string;
}

interface OverviewHeaderProps {
  greeting: string;
  dateLabel: string;
  expectedSummary: string;
  teams: OverviewTeamOption[];
  selectedTeamId: string | null;
  onTeamChange: (teamId: string | null) => void;
  isTeamsLoading?: boolean;
  teamsErrorMessage?: string | null;
  onRetryTeams?: () => void;
  isRetryingTeams?: boolean;
}

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

export function OverviewHeader({
  greeting,
  dateLabel,
  expectedSummary,
  teams,
  selectedTeamId,
  onTeamChange,
  isTeamsLoading = false,
  teamsErrorMessage = null,
  onRetryTeams,
  isRetryingTeams = false,
}: OverviewHeaderProps) {
  return (
    <header className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {greeting}
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          {dateLabel} · {expectedSummary}
        </p>
      </div>

      <div
        role="group"
        aria-label="Filter dashboard by team"
        className="flex w-full flex-wrap items-center gap-1 rounded-xl border border-border bg-card p-1 xl:w-auto xl:min-w-110 xl:justify-between"
      >
        <button
          type="button"
          aria-pressed={selectedTeamId === null}
          onClick={() => onTeamChange(null)}
          className={cn(
            "flex-1 rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm",
            FOCUS_RING_CLASSES,
            selectedTeamId === null
              ? "bg-violet-100 text-violet-800 ring-1 ring-violet-400"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          All teams
        </button>

        {isTeamsLoading
          ? Array.from({ length: 3 }, (_, index) => (
              <Skeleton
                key={index}
                className="h-8 min-w-20 flex-1 rounded-lg"
              />
            ))
          : null}

        {!isTeamsLoading && teamsErrorMessage ? (
          <div className="flex flex-1 flex-wrap items-center justify-end gap-2 px-2 py-1">
            <span className="text-xs text-destructive">{teamsErrorMessage}</span>

            {onRetryTeams ? (
              <button
                type="button"
                onClick={onRetryTeams}
                disabled={isRetryingTeams}
                aria-busy={isRetryingTeams}
                className={cn(
                  "inline-flex h-7 items-center gap-1 rounded-md border border-border px-2 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-60",
                  FOCUS_RING_CLASSES,
                )}
              >
                <RefreshCw
                  aria-hidden="true"
                  className={cn("size-3", isRetryingTeams && "animate-spin")}
                />
                {isRetryingTeams ? "Retrying…" : "Retry"}
              </button>
            ) : null}
          </div>
        ) : null}

        {!isTeamsLoading && !teamsErrorMessage
          ? teams.map((team) => (
              <button
                key={team.id}
                type="button"
                aria-pressed={selectedTeamId === team.id}
                onClick={() => onTeamChange(team.id)}
                className={cn(
                  "flex-1 rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm",
                  FOCUS_RING_CLASSES,
                  selectedTeamId === team.id
                    ? "bg-violet-100 text-violet-800 ring-1 ring-violet-400"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {team.label}
              </button>
            ))
          : null}
      </div>
    </header>
  );
}
