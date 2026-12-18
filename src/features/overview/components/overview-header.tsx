"use client";

import {
  OVERVIEW_TEAMS,
  type OverviewTeam,
} from "@/features/overview/data/overview-mock-data";

interface OverviewHeaderProps {
  selectedTeam: OverviewTeam;
  onTeamChange: (team: OverviewTeam) => void;
}

export function OverviewHeader({
  selectedTeam,
  onTeamChange,
}: OverviewHeaderProps) {
  return (
    <header className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Good evening, Mona
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Tuesday, December 1, 2026 · 14 members expected today
        </p>
      </div>

      <div
        role="group"
        aria-label="Filter dashboard by team"
              className="flex w-full flex-wrap items-center gap-1 rounded-xl border border-border bg-card p-1 xl:w-auto xl:min-w-110 
        xl:justify-between"
      >
        {OVERVIEW_TEAMS.map((team) => (
          <button
            key={team}
            type="button"
            aria-pressed={selectedTeam === team}
            onClick={() => onTeamChange(team)}
            className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
              selectedTeam === team
                ? "bg-violet-100 text-violet-800 ring-1 ring-violet-400"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            {team}
          </button>
        ))}
      </div>
    </header>
  );
}
