"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  MEMBERSHIP_STATUS_LABELS,
  ORG_ROLE_LABELS,
} from "@/features/auth/lib/membership";
import type { OrgRole } from "@/features/auth/types/auth";
import {
  MEMBER_ROLES,
  MEMBER_UPDATABLE_STATUSES,
  isMemberUpdatableStatus,
  isOrgRole,
  type MemberRecord,
  type MemberUpdatableStatus,
} from "@/features/members/api/members-api";
import { MemberStatusBadge } from "@/features/members/components/member-badges";
import {
  formatMemberDateTime,
  getMemberAvatarClass,
  getMemberInitials,
  getMemberName,
  getMemberPhone,
  getMemberTeamNames,
} from "@/features/members/lib/member-display";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const HEADER_CELL_CLASSES =
  "body-xs-medium bg-[#F7F9FE] px-4 py-3 text-left font-medium text-muted-foreground first:rounded-l-lg last:rounded-r-lg dark:bg-muted/50";

const ROW_CELL_CLASSES = "border-b border-border px-4 py-4 align-middle";

const OUTLINE_BUTTON_CLASSES =
  "body-sm-regular inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-transparent px-4 whitespace-nowrap text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60 dark:border-border";

const SELECT_TRIGGER_CLASSES =
  "body-sm-regular h-10! w-auto min-w-[124px] gap-2 rounded-lg border-input bg-card px-3 text-foreground disabled:cursor-not-allowed disabled:opacity-60";

interface LiveMembersTableProps {
  rows: readonly MemberRecord[];
  timeZone: string | null;
  canManage: boolean;
  busyMembershipId: string | null;
  hasActiveFilters: boolean;
  onRoleChange: (member: MemberRecord, role: OrgRole) => void;
  onStatusChange: (
    member: MemberRecord,
    status: MemberUpdatableStatus,
  ) => void;
  onView: (member: MemberRecord) => void;
  onRevokeSessions: (member: MemberRecord) => void;
  onResetFilters: () => void;
}

export function LiveMembersTable({
  rows,
  timeZone,
  canManage,
  busyMembershipId,
  hasActiveFilters,
  onRoleChange,
  onStatusChange,
  onView,
  onRevokeSessions,
  onResetFilters,
}: LiveMembersTableProps) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[1040px] border-separate border-spacing-0 text-left">
        <caption className="sr-only">
          Organization members with role, teams, membership status, and last
          seen time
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
              Teams
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Status
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Last seen
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={7}
                className="border-b border-border px-4 py-10 text-center"
              >
                <p className="body-sm-medium text-foreground">
                  {hasActiveFilters
                    ? "No members match these filters."
                    : "No members yet."}
                </p>

                <p className="body-xs-regular mt-1 text-muted-foreground">
                  {hasActiveFilters
                    ? "Try a different search or clear the filters."
                    : "Invite a member to add them to your organization."}
                </p>

                {hasActiveFilters ? (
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
                ) : null}
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const name = getMemberName(row);
              const isBusy = busyMembershipId === row.id;
              const teams = getMemberTeamNames(row);
              const lastSeen = formatMemberDateTime(
                row.last_seen_at,
                row.organization?.timezone ?? timeZone,
              );

              return (
                <tr key={row.id} aria-busy={isBusy}>
                  <td className={cn(ROW_CELL_CLASSES, "min-w-[220px]")}>
                    <button
                      type="button"
                      onClick={() => onView(row)}
                      className={cn(
                        "flex max-w-full items-center gap-3 rounded-lg text-left",
                        FOCUS_RING_CLASSES,
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "body-xs-medium flex size-8 shrink-0 items-center justify-center rounded-full text-white",
                          getMemberAvatarClass(row),
                        )}
                      >
                        {getMemberInitials(row)}
                      </span>

                      <span className="min-w-0">
                        <span className="body-sm-medium block truncate font-semibold text-foreground hover:text-[var(--action-primary-default)]">
                          {name}
                        </span>

                        <span className="body-xs-regular block truncate text-muted-foreground">
                          {teams.length > 0 ? teams.join(", ") : "No teams"}
                        </span>
                      </span>
                    </button>
                  </td>

                  <td
                    className={cn(
                      ROW_CELL_CLASSES,
                      "body-sm-regular whitespace-nowrap tabular-nums text-muted-foreground",
                    )}
                  >
                    {getMemberPhone(row)}
                  </td>

                  <td className={ROW_CELL_CLASSES}>
                    <Select
                      value={row.role}
                      disabled={!canManage || isBusy}
                      onValueChange={(value) => {
                        if (
                          isOrgRole(value) &&
                          value !== row.role &&
                          canManage &&
                          !isBusy
                        ) {
                          onRoleChange(row, value);
                        }
                      }}
                    >
                      <SelectTrigger
                        aria-label={`Role for ${name}`}
                        title={
                          canManage
                            ? undefined
                            : "Changing a role requires member management permission."
                        }
                        className={SELECT_TRIGGER_CLASSES}
                      >
                        <span>{ORG_ROLE_LABELS[row.role]}</span>
                      </SelectTrigger>

                      <SelectContent>
                        {MEMBER_ROLES.map((roleOption) => (
                          <SelectItem key={roleOption} value={roleOption}>
                            {ORG_ROLE_LABELS[roleOption]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </td>

                  <td className={ROW_CELL_CLASSES}>
                    {teams.length > 0 ? (
                      <div className="flex max-w-[220px] flex-wrap gap-1.5">
                        {teams.map((teamName) => (
                          <span
                            key={teamName}
                            className="body-xs-medium inline-flex items-center rounded-full border border-border bg-muted px-2 py-0.5 text-foreground"
                          >
                            {teamName}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="body-sm-regular text-muted-foreground">
                        No teams
                      </span>
                    )}
                  </td>

                  <td className={cn(ROW_CELL_CLASSES, "whitespace-nowrap")}>
                    <Select
                      value={row.status}
                      disabled={!canManage || isBusy}
                      onValueChange={(value) => {
                        if (
                          isMemberUpdatableStatus(value) &&
                          value !== row.status &&
                          canManage &&
                          !isBusy
                        ) {
                          onStatusChange(row, value);
                        }
                      }}
                    >
                      <SelectTrigger
                        aria-label={`Status for ${name}`}
                        title={
                          canManage
                            ? undefined
                            : "Changing a status requires member management permission."
                        }
                        className={SELECT_TRIGGER_CLASSES}
                      >
                        <MemberStatusBadge status={row.status} />
                      </SelectTrigger>

                      <SelectContent>
                        {row.status === "invited" ? (
                          <SelectItem value="invited" disabled>
                            {MEMBERSHIP_STATUS_LABELS.invited}
                          </SelectItem>
                        ) : null}

                        {MEMBER_UPDATABLE_STATUSES.map((statusOption) => (
                          <SelectItem key={statusOption} value={statusOption}>
                            {MEMBERSHIP_STATUS_LABELS[statusOption]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </td>

                  <td
                    className={cn(
                      ROW_CELL_CLASSES,
                      "body-sm-regular whitespace-nowrap text-muted-foreground",
                    )}
                  >
                    {lastSeen ?? "Never"}
                  </td>

                  <td className={cn(ROW_CELL_CLASSES, "whitespace-nowrap")}>
                    <button
                      type="button"
                      onClick={() => onRevokeSessions(row)}
                      disabled={!canManage || isBusy}
                      aria-label={`Revoke sessions for ${name}`}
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
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
