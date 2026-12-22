import {
  OverviewCard,
  OverviewCardHeader,
} from "@/features/overview/components/overview-card";

import { TEAM_STATS } from "@/features/overview/data/overview-mock-data";

import { cn } from "@/lib/utils";

interface TeamComparisonProps {
  selectedTeam: string;
}

export function TeamComparison({ selectedTeam }: TeamComparisonProps) {
  const teams = TEAM_STATS.filter(
    (team) => selectedTeam === "All teams" || team.name === selectedTeam,
  );

  return (
    <OverviewCard>
      <OverviewCardHeader
        title="Teams compared"
        isDemo
        action={
          <span className="text-[10px] text-muted-foreground">This week</span>
        }
      />

      <div className="space-y-5">
        {teams.length > 0 ? (
          teams.map((team) => (
            <div key={team.name}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-medium">{team.name}</span>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium">
                    {team.percentage}%
                  </span>

                  <span className="text-[10px] text-muted-foreground">
                    punctual
                  </span>
                </div>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                <div
                  className={cn("h-full rounded-full", team.color)}
                  style={{ width: `${team.percentage}%` }}
                />
              </div>
            </div>
          ))
        ) : (
          <p className="py-6 text-center text-sm text-muted-foreground">
            No team comparison data for this team.
          </p>
        )}
      </div>

      <div className="mt-7 rounded-2xl bg-muted p-4">
        <p className="text-xs leading-5 text-muted-foreground">
          Connected time shows time connected to the office, not productive
          work.
        </p>
      </div>
    </OverviewCard>
  );
}
