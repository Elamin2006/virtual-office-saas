"use client";

import { RotateCcw, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  MEMBER_ROLES,
  MEMBER_STATUSES,
  isMembershipStatus,
  isOrgRole,
} from "@/features/members/api/members-api";
import { MEMBERSHIP_STATUS_LABELS, ORG_ROLE_LABELS } from "@/features/auth/lib/membership";
import type { MembershipStatus, OrgRole } from "@/features/auth/types/auth";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const ALL_OPTION_VALUE = "__all__";

export interface MemberTeamFilterOption {
  id: string;
  name: string;
}

interface LiveMembersFiltersProps {
  search: string;
  role: OrgRole | null;
  status: MembershipStatus | null;
  teamId: string | null;
  teams: readonly MemberTeamFilterOption[];
  isTeamsLoading: boolean;
  teamsErrorMessage: string | null;
  hasActiveFilters: boolean;
  isFetching: boolean;
  onSearchChange: (value: string) => void;
  onRoleChange: (value: OrgRole | null) => void;
  onStatusChange: (value: MembershipStatus | null) => void;
  onTeamChange: (value: string | null) => void;
  onReset: () => void;
}

export function LiveMembersFilters({
  search,
  role,
  status,
  teamId,
  teams,
  isTeamsLoading,
  teamsErrorMessage,
  hasActiveFilters,
  isFetching,
  onSearchChange,
  onRoleChange,
  onStatusChange,
  onTeamChange,
  onReset,
}: LiveMembersFiltersProps) {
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
          aria-label="Search members"
          placeholder="Search by name or phone"
          onChange={(event) => onSearchChange(event.target.value)}
          className="h-10! rounded-lg border-input bg-card ps-9 text-sm"
        />
      </div>

      <Select
        value={role ?? ALL_OPTION_VALUE}
        onValueChange={(value) => {
          if (typeof value !== "string") {
            return;
          }

          if (value === ALL_OPTION_VALUE) {
            onRoleChange(null);
            return;
          }

          if (isOrgRole(value)) {
            onRoleChange(value);
          }
        }}
      >
        <SelectTrigger
          aria-label="Role filter"
          className="body-sm-regular h-10! w-auto gap-2 rounded-lg border-input bg-card px-3 text-foreground"
        >
          <span>{role ? ORG_ROLE_LABELS[role] : "All roles"}</span>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value={ALL_OPTION_VALUE}>All roles</SelectItem>
          {MEMBER_ROLES.map((roleOption) => (
            <SelectItem key={roleOption} value={roleOption}>
              {ORG_ROLE_LABELS[roleOption]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={status ?? ALL_OPTION_VALUE}
        onValueChange={(value) => {
          if (typeof value !== "string") {
            return;
          }

          if (value === ALL_OPTION_VALUE) {
            onStatusChange(null);
            return;
          }

          if (isMembershipStatus(value)) {
            onStatusChange(value);
          }
        }}
      >
        <SelectTrigger
          aria-label="Membership status filter"
          className="body-sm-regular h-10! w-auto gap-2 rounded-lg border-input bg-card px-3 text-foreground"
        >
          <span>
            {status ? MEMBERSHIP_STATUS_LABELS[status] : "All statuses"}
          </span>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value={ALL_OPTION_VALUE}>All statuses</SelectItem>
          {MEMBER_STATUSES.map((statusOption) => (
            <SelectItem key={statusOption} value={statusOption}>
              {MEMBERSHIP_STATUS_LABELS[statusOption]}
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
            {isTeamsLoading ? "Loading teams…" : (selectedTeam?.name ?? "All teams")}
          </span>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value={ALL_OPTION_VALUE}>All teams</SelectItem>
          {teams.map((team) => (
            <SelectItem key={team.id} value={team.id}>
              {team.name}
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
        <span
          role="status"
          className="body-xs-regular text-muted-foreground"
        >
          Updating…
        </span>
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
