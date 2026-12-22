import Link from "next/link";

import type { DashboardPresenceEntry } from "@/features/dashboard/api/dashboard-api";
import {
  DashboardEmptyState,
  DashboardErrorState,
  DashboardListSkeleton,
} from "@/features/dashboard/components/dashboard-state";
import {
  formatPresenceStatus,
  getPresenceAvatarTone,
} from "@/features/dashboard/lib/dashboard-formatters";
import {
  OverviewCard,
  OverviewCardHeader,
} from "@/features/overview/components/overview-card";
import {
  AVATAR_COLORS,
  OFFICE_MEMBERS,
} from "@/features/overview/data/overview-mock-data";
import { getDisplayInitials } from "@/features/profile/lib/profile-display";

export type OfficePresenceState =
  | "loading"
  | "ready"
  | "error"
  | "no-organization";

interface OfficePresenceProps {
  selectedTeam: string;
  isDemoSession: boolean;
  members: DashboardPresenceEntry[];
  state: OfficePresenceState;
  errorMessage?: string | null;
  onRetry?: () => void;
  isRetrying?: boolean;
}

function getPresenceLocation(entry: DashboardPresenceEntry): string {
  const roomName = entry.place?.room?.name?.trim();
  const statusLabel = entry.place?.in_conversation
    ? "In a conversation"
    : formatPresenceStatus(entry.place?.status);

  const parts = [roomName, statusLabel].filter(
    (part): part is string => Boolean(part),
  );

  if (parts.length > 0) {
    return parts.join(" · ");
  }

  return formatPresenceStatus(entry.presence) || "Connected";
}

function getPresenceStatusLabel(entry: DashboardPresenceEntry): string {
  if (entry.place?.in_conversation) {
    return "In a conversation";
  }

  const statusLabel = formatPresenceStatus(entry.place?.status);

  return statusLabel || "Connected";
}

export function OfficePresence({
  selectedTeam,
  isDemoSession,
  members,
  state,
  errorMessage,
  onRetry,
  isRetrying = false,
}: OfficePresenceProps) {
  const headerAction = (
    <Link
      href="/dashboard/virtual-office"
      className="text-xs text-blue-600 hover:underline"
    >
      Enter office
    </Link>
  );

  if (isDemoSession) {
    const demoMembers = OFFICE_MEMBERS.filter(
      (member) => selectedTeam === "All teams" || member.team === selectedTeam,
    );

    return (
      <OverviewCard>
        <OverviewCardHeader
          title="Live in the office now"
          isDemo
          action={headerAction}
        />

        <div className="space-y-3">
          {demoMembers.length > 0 ? (
            demoMembers.map((member) => (
              <div
                key={member.name}
                className="flex items-center gap-3 rounded-lg py-1"
              >
                <span
                  className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${AVATAR_COLORS[member.tone]}`}
                >
                  {member.initials}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {member.name}
                  </p>

                  <p className="truncate text-xs text-muted-foreground">
                    {member.location}
                  </p>
                </div>

                <span
                  aria-label={
                    member.status === "online"
                      ? "Available"
                      : "In a conversation"
                  }
                  className={`size-2 shrink-0 rounded-full ring-2 ring-background ${
                    member.status === "online"
                      ? "bg-emerald-600"
                      : "bg-amber-700"
                  }`}
                />
              </div>
            ))
          ) : (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No members found for this team.
            </p>
          )}
        </div>
      </OverviewCard>
    );
  }

  return (
    <OverviewCard>
      <OverviewCardHeader title="Live in the office now" action={headerAction} />

      {state === "loading" ? (
        <DashboardListSkeleton rows={4} />
      ) : state === "error" ? (
        <DashboardErrorState
          compact
          title="Could not load live presence"
          message={
            errorMessage ?? "Live presence could not be loaded. Try again."
          }
          onRetry={onRetry}
          isRetrying={isRetrying}
        />
      ) : state === "no-organization" ? (
        <DashboardEmptyState message="Select an organization to see who is connected right now." />
      ) : members.length === 0 ? (
        <DashboardEmptyState message="No one is connected to the office right now." />
      ) : (
        <div className="space-y-3">
          {members.map((entry) => {
            const name = entry.membership.name?.trim() || "Member";
            const statusLabel = getPresenceStatusLabel(entry);
            const isBusy = Boolean(entry.place?.in_conversation);
            const tone = getPresenceAvatarTone(entry.membership.id);

            return (
              <div
                key={entry.membership.id}
                className="flex items-center gap-3 rounded-lg py-1"
              >
                <span
                  className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${AVATAR_COLORS[tone] ?? AVATAR_COLORS.purple}`}
                >
                  {getDisplayInitials(name)}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{name}</p>

                  <p className="truncate text-xs text-muted-foreground">
                    {getPresenceLocation(entry)}
                  </p>
                </div>

                <span
                  role="img"
                  aria-label={statusLabel}
                  title={statusLabel}
                  className={`size-2 shrink-0 rounded-full ring-2 ring-background ${
                    isBusy ? "bg-amber-700" : "bg-emerald-600"
                  }`}
                />
              </div>
            );
          })}

          {selectedTeam !== "All teams" ? (
            <p className="pt-1 text-[10px] leading-4 text-muted-foreground">
              Live presence is not filtered by team because the presence API
              does not include team data.
            </p>
          ) : null}
        </div>
      )}
    </OverviewCard>
  );
}
