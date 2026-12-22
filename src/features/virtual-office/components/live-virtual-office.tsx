"use client";

import { RefreshCw, Users } from "lucide-react";
import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import type { DashboardPresenceEntry } from "@/features/dashboard/api/dashboard-api";
import {
  DashboardEmptyState,
  DashboardErrorState,
  DashboardListSkeleton,
} from "@/features/dashboard/components/dashboard-state";
import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import { useOrganizationPresence } from "@/features/dashboard/hooks/use-dashboard-queries";
import { getDashboardErrorMessage } from "@/features/dashboard/lib/dashboard-formatters";
import { MeetingPanel } from "@/features/virtual-office/components/meeting-panel";
import { usePermissions } from "@/hooks/use-permissions";
import { ROLES } from "@/lib/authorization/permissions";
import {
  useAllWorkspaces,
  useWorkspace,
} from "@/features/workspaces/hooks/use-workspaces";
import {
  getWorkspaceName,
  getWorkspacesLoadErrorMessage,
} from "@/features/workspaces/lib/workspace-display";
import type {
  WorkspaceMap,
  WorkspaceRecord,
} from "@/features/workspaces/api/workspaces-api";
import { cn } from "@/lib/utils";

interface LiveVirtualOfficeProps {
  organizationId: string;
  organizationName: string;
  canViewPresence: boolean;
}

interface MapCoordinate {
  left: string;
  top: string;
  width?: string;
  height?: string;
}

function toPercent(value: number, total: number): string {
  if (!Number.isFinite(value) || !Number.isFinite(total) || total <= 0) {
    return "0%";
  }

  return `${Math.min(100, Math.max(0, (value / total) * 100))}%`;
}

function getMapCoordinate(
  map: WorkspaceMap,
  rect: { x: number; y: number; w?: number; h?: number },
): MapCoordinate {
  return {
    left: toPercent(rect.x, map.width),
    top: toPercent(rect.y, map.height),
    ...(typeof rect.w === "number"
      ? { width: toPercent(rect.w, map.width) }
      : {}),
    ...(typeof rect.h === "number"
      ? { height: toPercent(rect.h, map.height) }
      : {}),
  };
}

function getPresenceLocation(entry: DashboardPresenceEntry): string {
  const roomName = entry.place?.room?.name?.trim();

  if (roomName) {
    return entry.place?.in_conversation
      ? `${roomName} · In a conversation`
      : roomName;
  }

  return entry.place?.in_conversation ? "In a conversation" : "Open area";
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return "CM";
  }

  return parts.length === 1
    ? parts[0].slice(0, 2).toUpperCase()
    : `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function PresencePanel({
  entries,
  isLoading,
  isError,
  canViewPresence,
  errorMessage,
  onRefresh,
  isRefreshing,
}: {
  entries: readonly DashboardPresenceEntry[];
  isLoading: boolean;
  isError: boolean;
  canViewPresence: boolean;
  errorMessage: string | null;
  onRefresh: () => void;
  isRefreshing: boolean;
}) {
  return (
    <aside
      aria-label="Workspace presence snapshot"
      className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Users aria-hidden="true" className="size-4 text-muted-foreground" />
            <h2 className="body-md-medium font-semibold text-foreground">
              Connected now
            </h2>
          </div>
          <p className="body-xs-regular mt-1 text-muted-foreground">
            Server snapshot, not a live socket feed.
          </p>
        </div>

        {canViewPresence ? (
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label="Refresh presence"
            title="Refresh presence"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)] disabled:pointer-events-none disabled:opacity-60"
          >
            <RefreshCw
              aria-hidden="true"
              className={cn("size-4", isRefreshing && "animate-spin")}
            />
          </button>
        ) : null}
      </div>

      <div className="mt-4">
        {!canViewPresence ? (
          <DashboardEmptyState message="Presence is available to organization admins and mentors only." />
        ) : isLoading ? (
          <DashboardListSkeleton rows={4} />
        ) : isError ? (
          <DashboardErrorState
            compact
            title="Could not load presence"
            message={errorMessage ?? "Refresh to try again."}
            onRetry={onRefresh}
            isRetrying={isRefreshing}
          />
        ) : entries.length === 0 ? (
          <DashboardEmptyState message="No one is connected to this workspace in the latest snapshot." />
        ) : (
          <ul className="space-y-3">
            {entries.map((entry) => {
              const name = entry.membership.name?.trim() || "Member";
              const isInConversation = Boolean(entry.place?.in_conversation);

              return (
                <li key={entry.membership.id} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="body-xs-medium flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-600 text-white"
                  >
                    {getInitials(name)}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="body-sm-medium truncate font-medium text-foreground">
                      {name}
                    </p>
                    <p className="body-xs-regular truncate text-muted-foreground">
                      {getPresenceLocation(entry)}
                    </p>
                  </div>

                  <span
                    className={cn(
                      "body-xs-medium shrink-0 rounded-full border px-2 py-0.5",
                      isInConversation
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200"
                        : "border-emerald-600/30 bg-emerald-600/10 text-emerald-800 dark:text-emerald-200",
                    )}
                  >
                    {isInConversation ? "Busy" : "Connected"}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}

function WorkspaceMap({ workspace }: { workspace: WorkspaceRecord }) {
  const map = workspace.map;
  const safeWidth = Math.max(1, map.width);
  const safeHeight = Math.max(1, map.height);

  return (
    <section
      aria-label={`${getWorkspaceName(workspace)} map`}
      className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 p-3 shadow-sm sm:p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-slate-200">
        <div>
          <h2 className="body-md-medium font-semibold text-white">
            {getWorkspaceName(workspace)}
          </h2>
          <p className="body-xs-regular mt-0.5 text-slate-300">
            {map.width} × {map.height} tiles · {map.theme || "Default"} theme
          </p>
        </div>
        <span className="body-xs-medium rounded-full border border-slate-600 bg-slate-900 px-2.5 py-1 text-slate-200">
          Map configuration
        </span>
      </div>

      <div className="overflow-auto rounded-xl border border-slate-700 bg-slate-900 p-2">
        <div
          className="relative min-w-130 overflow-hidden rounded-lg bg-[linear-gradient(rgba(148,163,184,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.16)_1px,transparent_1px)] bg-size-[5%_5%]"
          style={{ aspectRatio: `${safeWidth} / ${safeHeight}` }}
        >
          {(workspace.rooms ?? []).map((room) => (
            <article
              key={room.id}
              style={getMapCoordinate(map, room.bounds)}
              className={cn(
                "absolute overflow-hidden border p-1.5 sm:p-2",
                room.privacy === "private"
                  ? "border-violet-300/80 bg-violet-400/15"
                  : "border-cyan-300/80 bg-cyan-400/15",
              )}
            >
              <p className="body-xs-medium truncate text-white">{room.name}</p>
              <p className="hidden text-[10px] text-slate-200 sm:block">
                {room.privacy === "private" ? "Private" : "Public"}
              </p>
            </article>
          ))}

          {map.obstacles.map((obstacle, index) => (
            <span
              key={`${obstacle.x}-${obstacle.y}-${index}`}
              aria-hidden="true"
              style={getMapCoordinate(map, obstacle)}
              className="absolute rounded-sm bg-slate-500/80 shadow-sm"
            />
          ))}

          {map.furniture.map((item, index) => {
            const coordinate = getMapCoordinate(map, item);
            const width = coordinate.width ?? "4%";
            const height = coordinate.height ?? "4%";

            return (
              <span
                key={`${item.kind}-${item.x}-${item.y}-${index}`}
                aria-hidden="true"
                style={{ ...coordinate, width, height }}
                className="absolute rounded-sm border border-amber-200/40 bg-amber-300/45"
              />
            );
          })}

          <span
            style={{
              left: toPercent(map.spawn.x, map.width),
              top: toPercent(map.spawn.y, map.height),
            }}
            className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-sky-500 shadow-sm"
          >
            <span className="sr-only">Configured spawn point</span>
          </span>
        </div>
      </div>

      <p className="body-xs-regular mt-3 text-slate-300">
        Spawn point, rooms, obstacles, and furniture are from the workspace API.
        Avatar positions and room entry need the missing world-server protocol.
      </p>
    </section>
  );
}

export function LiveVirtualOffice({
  organizationId,
  organizationName,
  canViewPresence,
}: LiveVirtualOfficeProps) {
  const dashboard = useDashboardContext();
  const { role } = usePermissions();
  const canHostMeetings =
    role === ROLES.ORGANIZATION_ADMIN || role === ROLES.SENIOR_MENTOR;
  const timeZone = dashboard.timeZone;

  const workspacesQuery = useAllWorkspaces(organizationId);
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<string | null>(
    null,
  );
  const workspaces = workspacesQuery.data ?? [];
  const effectiveWorkspaceId =
    selectedWorkspaceId && workspaces.some((workspace) => workspace.id === selectedWorkspaceId)
      ? selectedWorkspaceId
      : (workspaces[0]?.id ?? null);
  const workspaceQuery = useWorkspace(organizationId, effectiveWorkspaceId);
  const presenceQuery = useOrganizationPresence(
    organizationId,
    canViewPresence,
  );
  const presenceEntries = (presenceQuery.data ?? []).filter(
    (entry) => entry.place?.workspace_id === effectiveWorkspaceId,
  );

  if (workspacesQuery.isPending) {
    return <div aria-busy="true" className="h-120 animate-pulse rounded-2xl bg-muted" />;
  }

  if (workspacesQuery.isError) {
    return (
      <DashboardErrorState
        title="Could not load workspaces"
        message={getWorkspacesLoadErrorMessage(workspacesQuery.error)}
        onRetry={() => void workspacesQuery.refetch()}
        isRetrying={workspacesQuery.isFetching}
      />
    );
  }

  if (!effectiveWorkspaceId) {
    return (
      <DashboardEmptyState message="You do not have an accessible workspace yet. Ask an organization admin to create one." />
    );
  }

  const workspaceErrorMessage = workspaceQuery.isError
    ? getWorkspacesLoadErrorMessage(workspaceQuery.error)
    : null;
  const presenceErrorMessage = presenceQuery.isError
    ? getDashboardErrorMessage(presenceQuery.error, "Refresh to try again.")
    : null;

  return (
    <div className="flex w-full flex-col gap-5">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-heading-32 font-bold tracking-tight text-foreground">
            Virtual office
          </h1>
          <p className="body-sm-regular mt-1.5 text-muted-foreground">
            {organizationName} · workspace map and authorized presence snapshot
          </p>
        </div>

        <div className="w-full lg:w-72">
          <label htmlFor="virtual-office-workspace" className="body-xs-medium mb-1.5 block text-muted-foreground">
            Workspace
          </label>
          <Select
            value={effectiveWorkspaceId}
            onValueChange={setSelectedWorkspaceId}
          >
            <SelectTrigger id="virtual-office-workspace" className="w-full">
              <span className="truncate">
                {workspaces.find((workspace) => workspace.id === effectiveWorkspaceId)
                  ? getWorkspaceName(
                      workspaces.find((workspace) => workspace.id === effectiveWorkspaceId)!,
                    )
                  : "Select a workspace"}
              </span>
            </SelectTrigger>
            <SelectContent>
              {workspaces.map((workspace) => (
                <SelectItem key={workspace.id} value={workspace.id}>
                  {getWorkspaceName(workspace)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </header>

      <p role="note" className="body-xs-regular rounded-lg border border-amber-500/30 bg-amber-500/5 px-3.5 py-2.5 text-muted-foreground">
        Live map data, meeting tokens, and room meeting controls are connected
        to the API. Realtime movement, media transport, and live connection
        status are not connected in this build.
      </p>

      {workspaceQuery.isPending ? (
        <div aria-busy="true" className="h-120 animate-pulse rounded-2xl bg-muted" />
      ) : workspaceQuery.isError || !workspaceQuery.data ? (
        <DashboardErrorState
          title="Could not load this workspace"
          message={workspaceErrorMessage ?? "Choose another workspace or try again."}
          onRetry={() => void workspaceQuery.refetch()}
          isRetrying={workspaceQuery.isFetching}
        />
      ) : (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          <WorkspaceMap workspace={workspaceQuery.data} />

          <div className="flex min-w-0 flex-col gap-5">
            <MeetingPanel
              key={effectiveWorkspaceId}
              organizationId={organizationId}
              workspaceId={effectiveWorkspaceId}
              rooms={workspaceQuery.data.rooms ?? []}
              canHostMeetings={canHostMeetings}
              canRecord={canHostMeetings}
              timeZone={timeZone}
            />

            <PresencePanel
              entries={presenceEntries}
              isLoading={presenceQuery.isPending}
              isError={presenceQuery.isError}
              canViewPresence={canViewPresence}
              errorMessage={presenceErrorMessage}
              onRefresh={() => void presenceQuery.refetch()}
              isRefreshing={presenceQuery.isFetching}
            />
          </div>
        </div>
      )}
    </div>
  );
}
