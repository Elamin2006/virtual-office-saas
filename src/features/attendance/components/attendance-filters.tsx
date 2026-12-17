// src/features/attendance/components/attendance-filters.tsx
"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  ATTENDANCE_ALL_VALUE,
  ATTENDANCE_DATE_OPTIONS,
  ATTENDANCE_ROLES,
  ATTENDANCE_STATUSES,
  ATTENDANCE_STATUS_META,
  ATTENDANCE_TEAMS,
} from "@/features/attendance/data/attendance-mock";

interface FilterOption {
  readonly value: string;
  readonly label: string;
}

const DATE_OPTIONS: readonly FilterOption[] = ATTENDANCE_DATE_OPTIONS;

const TEAM_OPTIONS: readonly FilterOption[] = [
  { value: ATTENDANCE_ALL_VALUE, label: "All teams" },
  ...ATTENDANCE_TEAMS.map((team) => ({ value: team, label: team })),
];

const ROLE_OPTIONS: readonly FilterOption[] = [
  { value: ATTENDANCE_ALL_VALUE, label: "All roles" },
  ...ATTENDANCE_ROLES.map((role) => ({ value: role, label: role })),
];

const STATUS_OPTIONS: readonly FilterOption[] = [
  { value: ATTENDANCE_ALL_VALUE, label: "All status" },
  ...ATTENDANCE_STATUSES.map((status) => ({
    value: status,
    label: ATTENDANCE_STATUS_META[status].label,
  })),
];

interface AttendanceFiltersProps {
  date: string;
  team: string;
  role: string;
  status: string;
  onDateChange: (value: string) => void;
  onTeamChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export function AttendanceFilters({
  date,
  team,
  role,
  status,
  onDateChange,
  onTeamChange,
  onRoleChange,
  onStatusChange,
}: AttendanceFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <FilterSelect
        label="Attendance date"
        value={date}
        options={DATE_OPTIONS}
        onChange={onDateChange}
      />

      <FilterSelect
        label="Team"
        value={team}
        options={TEAM_OPTIONS}
        onChange={onTeamChange}
      />

      <FilterSelect
        label="Role"
        value={role}
        options={ROLE_OPTIONS}
        onChange={onRoleChange}
      />

      <FilterSelect
        label="Status"
        value={status}
        options={STATUS_OPTIONS}
        onChange={onStatusChange}
      />
    </div>
  );
}

interface FilterSelectProps {
  label: string;
  value: string;
  options: readonly FilterOption[];
  onChange: (value: string) => void;
}

function FilterSelect({ label, value, options, onChange }: FilterSelectProps) {
  const selected = options.find((option) => option.value === value);

  return (
    <Select
      value={value}
      onValueChange={(next) => {
        if (typeof next === "string") {
          onChange(next);
        }
      }}
    >
      <SelectTrigger
        aria-label={label}
        className="body-sm-regular h-10 w-auto gap-2 rounded-lg border-border bg-card px-3.5 text-foreground"
      >
        <span>{selected?.label ?? label}</span>
      </SelectTrigger>

      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
