"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { MembersMembershipBadge } from "@/features/members/components/members-membership-badge";
import { MembersPresenceIndicator } from "@/features/members/components/members-presence-indicator";
import {
  MEMBER_ROLES,
  isMemberRole,
  type MemberRole,
  type MemberRow,
} from "@/features/members/data/members-mock";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const HEADER_CELL_CLASSES =
  "body-xs-medium bg-[#F7F9FE] px-4 py-3 text-left font-medium text-muted-foreground first:rounded-l-lg last:rounded-r-lg";

const ROW_CELL_CLASSES = "border-b border-border px-4 py-4 align-middle";

const OUTLINE_BUTTON_CLASSES =
  "body-sm-regular inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-transparent px-4 whitespace-nowrap text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60";

interface MembersTableProps {
  rows: readonly MemberRow[];
  canManage: boolean;
  onRoleChange: (memberId: string, role: MemberRole) => void;
  onRevokeSessions: (member: MemberRow) => void;
  onResetFilters: () => void;
}

export function MembersTable({
  rows,
  canManage,
  onRoleChange,
  onRevokeSessions,
  onResetFilters,
}: MembersTableProps) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[960px] border-separate border-spacing-0 text-left">
        <caption className="sr-only">
          Organization members with role, team, presence, and membership status
        </caption>

        <thead>
          <tr>
            <th scope="col" className={HEADER_CELL_CLASSES}>
              Member
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Mobile
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Role
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              The team
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Presence
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Membership
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={7} className="border-b border-border px-4 py-10 text-center">
                <p className="body-sm-medium text-foreground">
                  No members match these filters.
                </p>

                <p className="body-xs-regular mt-1 text-muted-foreground">
                  Try a different tab or clear the team filter.
                </p>

                <button
                  type="button"
                  onClick={onResetFilters}
                  className={cn(
                    OUTLINE_BUTTON_CLASSES,
                    "mt-4",
                    FOCUS_RING_CLASSES,
                  )}
                >
                  Reset filters
                </button>
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id}>
                <td className={cn(ROW_CELL_CLASSES, "min-w-[220px]")}>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "body-xs-medium flex size-8 shrink-0 items-center justify-center rounded-full text-white",
                        row.avatarClassName,
                      )}
                    >
                      {row.initials}
                    </span>

                    <div className="min-w-0">
                      <p className="body-sm-medium truncate font-semibold text-foreground">
                        {row.name}
                      </p>

                      <p className="body-xs-regular text-muted-foreground">
                        {row.team}
                      </p>
                    </div>
                  </div>
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular whitespace-nowrap tabular-nums text-muted-foreground",
                  )}
                >
                  {row.phone}
                </td>

                <td className={ROW_CELL_CLASSES}>
                  <Select
                    value={row.role}
                    disabled={!canManage}
                    onValueChange={(value) => {
                      if (isMemberRole(value)) {
                        onRoleChange(row.id, value);
                      }
                    }}
                  >
                    <SelectTrigger
                      aria-label={`Role for ${row.name}`}
                      title={
                        canManage
                          ? undefined
                          : "Changing a role requires member management permission."
                      }
                      className="body-sm-regular h-10! w-[128px] rounded-lg border-input bg-card px-3 text-foreground disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span>{row.role}</span>
                    </SelectTrigger>

                    <SelectContent>
                      {MEMBER_ROLES.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular whitespace-nowrap text-foreground",
                  )}
                >
                  {row.team}
                </td>

                <td className={cn(ROW_CELL_CLASSES, "whitespace-nowrap")}>
                  <MembersPresenceIndicator presence={row.presence} />
                </td>

                <td className={cn(ROW_CELL_CLASSES, "whitespace-nowrap")}>
                  <MembersMembershipBadge membership={row.membership} />
                </td>

                <td className={cn(ROW_CELL_CLASSES, "whitespace-nowrap")}>
                  <button
                    type="button"
                    onClick={() => onRevokeSessions(row)}
                    disabled={!canManage}
                    aria-label={`Revoke sessions for ${row.name}`}
                    title={
                      canManage
                        ? undefined
                        : "Revoking sessions requires member management permission."
                    }
                    className={cn(OUTLINE_BUTTON_CLASSES, FOCUS_RING_CLASSES)}
                  >
                    Revoke sessions
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
