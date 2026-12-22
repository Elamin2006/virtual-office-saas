"use client";

import { RotateCcw, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const ALL_OPTION_VALUE = "__all__";

export interface ScheduleFilterOption {
  id: string;
  label: string;
}

interface SchedulesFiltersProps {
  search: string;
  membershipId: string | null;
  teamId: string | null;
  members: readonly ScheduleFilterOption[];
  teams: readonly ScheduleFilterOption[];
  isMembersLoading: boolean;
  isTeamsLoading: boolean;
  membersErrorMessage: string | null;
  teamsErrorMessage: string | null;
  hasActiveFilters: boolean;
  isFetching: boolean;
  onSearchChange: (value: string) => void;
  onMembershipChange: (value: string | null) => void;
  onTeamChange: (value: string | null) => void;
  onReset: () => void;
}

export function SchedulesFilters({
  search,
  membershipId,
  teamId,
  members,
  teams,
  isMembersLoading,
  isTeamsLoading,
  membersErrorMessage,
  teamsErrorMessage,
  hasActiveFilters,
  isFetching,
  onSearchChange,
  onMembershipChange,
  onTeamChange,
  onReset,
}: SchedulesFiltersProps) {
  const selectedMember =
    members.find((member) => member.id === membershipId) ?? null;
  const selectedTeam = teams.find((team) => team.id === teamId) ?? null;

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="relative min-w-[220px] flex-1 sm:max-w-[320px]">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          value={search}
          maxLength={100}
          aria-label="Search schedules"
          placeholder="Search schedules by name"
          onChange={(event) => onSearchChange(event.target.value)}
          className="h-10! rounded-lg border-input bg-card ps-9 text-sm"
        />
      </div>

      <Select
        value={membershipId ?? ALL_OPTION_VALUE}
        disabled={isMembersLoading}
        onValueChange={(value) => {
          if (typeof value !== "string") {
            return;
          }

          if (value === ALL_OPTION_VALUE) {
            onMembershipChange(null);
            return;
          }

          if (members.some((member) => member.id === value)) {
            onMembershipChange(value);
          }
        }}
      >
        <SelectTrigger
          aria-label="Member filter"
          aria-busy={isMembersLoading}
          title={
            isMembersLoading
              ? "Loading members…"
              : membersErrorMessage
                ? membersErrorMessage
                : undefined
          }
          className="body-sm-regular h-10! w-auto gap-2 rounded-lg border-input bg-card px-3 text-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>
            {isMembersLoading
              ? "Loading members…"
              : (selectedMember?.label ?? "All members")}
          </span>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value={ALL_OPTION_VALUE}>All members</SelectItem>
          {members.map((member) => (
            <SelectItem key={member.id} value={member.id}>
              {member.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={teamId ?? ALL_OPTION_VALUE}
        disabled={isTeamsLoading}
        onValueChange={(value) => {
          if (typeof value !== "string") {
            return;
          }

          if (value === ALL_OPTION_VALUE) {
            onTeamChange(null);
            return;
          }

          if (teams.some((team) => team.id === value)) {
            onTeamChange(value);
          }
        }}
      >
        <SelectTrigger
          aria-label="Team filter"
          aria-busy={isTeamsLoading}
          title={
            isTeamsLoading
              ? "Loading teams…"
              : teamsErrorMessage
                ? teamsErrorMessage
                : undefined
          }
          className="body-sm-regular h-10! w-auto gap-2 rounded-lg border-input bg-card px-3 text-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>
            {isTeamsLoading
              ? "Loading teams…"
              : (selectedTeam?.label ?? "All teams")}
          </span>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value={ALL_OPTION_VALUE}>All teams</SelectItem>
          {teams.map((team) => (
            <SelectItem key={team.id} value={team.id}>
              {team.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasActiveFilters ? (
        <button
          type="button"
          onClick={onReset}
          className={cn(
            "body-sm-regular inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-transparent px-3.5 whitespace-nowrap text-foreground transition-colors hover:bg-muted",
            FOCUS_RING_CLASSES,
          )}
        >
          <RotateCcw aria-hidden="true" className="size-3.5" />
          Reset filters
        </button>
      ) : null}

      {isFetching ? (
        <span role="status" className="body-xs-regular text-muted-foreground">
          Updating…
        </span>
      ) : null}

      {membersErrorMessage ? (
        <p
          role="status"
          className="body-xs-regular basis-full text-muted-foreground"
        >
          {membersErrorMessage}
        </p>
      ) : null}

      {teamsErrorMessage ? (
        <p
          role="status"
          className="body-xs-regular basis-full text-muted-foreground"
        >
          {teamsErrorMessage}
        </p>
      ) : null}
    </div>
  );
}
