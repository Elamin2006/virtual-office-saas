"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  MEMBER_TEAMS,
  MEMBERS_ALL_VALUE,
  MEMBERS_TABS,
  type MembersTabValue,
  type MembersTeamFilterValue,
} from "@/features/members/data/members-mock";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const TEAM_FILTER_OPTIONS: ReadonlyArray<{
  value: MembersTeamFilterValue;
  label: string;
}> = [
  { value: MEMBERS_ALL_VALUE, label: "All teams" },
  ...MEMBER_TEAMS.map((team) => ({ value: team, label: team })),
];

interface MembersFiltersProps {
  tab: MembersTabValue;
  team: MembersTeamFilterValue;
  onTabChange: (tab: MembersTabValue) => void;
  onTeamChange: (team: MembersTeamFilterValue) => void;
}

export function MembersFilters({
  tab,
  team,
  onTabChange,
  onTeamChange,
}: MembersFiltersProps) {
  const selectedTeam = TEAM_FILTER_OPTIONS.find(
    (option) => option.value === team,
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div
        role="group"
        aria-label="Filter members"
        className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-card p-1"
      >
        {MEMBERS_TABS.map((option) => {
          const isActive = option.value === tab;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onTabChange(option.value)}
              className={cn(
                "body-sm-medium rounded-lg px-4 py-2 transition-colors",
                FOCUS_RING_CLASSES,
                isActive
                  ? "bg-[var(--form-focus-shadow)] text-[var(--action-primary-default)]"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <Select
        value={team}
        onValueChange={(value) => {
          const match = TEAM_FILTER_OPTIONS.find(
            (option) => option.value === value,
          );

          if (match) {
            onTeamChange(match.value);
          }
        }}
      >
        <SelectTrigger
          aria-label="Team filter"
          className="body-sm-regular h-10 w-auto gap-2 rounded-lg border-border bg-card px-3.5 text-foreground"
        >
          <span>{selectedTeam?.label ?? "All teams"}</span>
        </SelectTrigger>

        <SelectContent>
          {TEAM_FILTER_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
