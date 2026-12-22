"use client";

import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import { RoomsPageHeader } from "@/features/rooms/components/rooms-page-header";
import { RoomsSkeleton } from "@/features/rooms/components/rooms-skeleton";
import { LiveWorkspaceRooms } from "@/features/workspaces/components/live-workspace-rooms";
import { WorkspacesErrorState } from "@/features/workspaces/components/workspaces-error-state";
import {
  useAllWorkspaces,
  useWorkspace,
} from "@/features/workspaces/hooks/use-workspaces";
import {
  getRoomName,
  getWorkspaceName,
  getWorkspacesLoadErrorMessage,
} from "@/features/workspaces/lib/workspace-display";
import { isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface LiveRoomsPageProps {
  organizationId: string;
  organizationName: string;
  canManageRooms: boolean;
}

export function LiveRoomsPage({
  organizationId,
  organizationName,
  canManageRooms,
}: LiveRoomsPageProps) {
  const queryClient = useQueryClient();

  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<string | null>(
    null,
  );
  const [openRoomNotice, setOpenRoomNotice] = useState<string | null>(null);

  const workspacesQuery = useAllWorkspaces(organizationId);
  const workspaces = workspacesQuery.data ?? [];

  const effectiveSelectedId =
    selectedWorkspaceId &&
    workspaces.some((workspace) => workspace.id === selectedWorkspaceId)
      ? selectedWorkspaceId
      : (workspaces[0]?.id ?? null);
  const selectedSummary =
    workspaces.find((workspace) => workspace.id === effectiveSelectedId) ?? null;

  const detailQuery = useWorkspace(organizationId, effectiveSelectedId);

  const unauthorizedError = [workspacesQuery.error, detailQuery.error].find(
    (error) => isApiError(error) && error.status === 401,
  );

  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  if (workspacesQuery.isPending) {
    return <RoomsSkeleton />;
  }

  if (workspacesQuery.isError && !workspacesQuery.data) {
    const error = workspacesQuery.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <RoomsPageHeader
          summary={`${organizationName} · room access is enforced by the server`}
          canCreate={false}
          onCreateRoom={() => undefined}
        />

        <WorkspacesErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load workspaces"
          }
          message={getWorkspacesLoadErrorMessage(error)}
          isUnauthorized={isUnauthorized}
          onRetry={() => void workspacesQuery.refetch()}
          isRetrying={workspacesQuery.isFetching}
        />
      </div>
    );
  }

  if (workspaces.length === 0) {
    return (
      <div className="flex w-full flex-col gap-5">
        <RoomsPageHeader
          summary={`${organizationName} · room access is enforced by the server`}
          canCreate={false}
          onCreateRoom={() => undefined}
        />

        <section className="rounded-2xl border border-border bg-card px-6 py-12 text-center">
          <h2 className="body-md-medium font-semibold text-foreground">
            No workspaces yet
          </h2>

          <p className="body-sm-regular mx-auto mt-1.5 max-w-md text-muted-foreground">
            Rooms belong to a workspace. Create a workspace first, then add
            rooms to it.
          </p>

          <Link
            href="/dashboard/workspaces"
            className={cn(
              "button-primary body-md-medium mt-5 inline-flex h-10 items-center justify-center rounded-lg px-5 transition",
              FOCUS_RING_CLASSES,
            )}
          >
            Go to workspaces
          </Link>
        </section>
      </div>
    );
  }

  const workspaceName = selectedSummary
    ? getWorkspaceName(selectedSummary)
    : "Workspace";
  const detailWorkspace = detailQuery.data ?? selectedSummary;

  return (
    <div className="flex w-full flex-col gap-5">
      <RoomsPageHeader
        summary={`${workspaceName} workspace · room access is enforced by the server`}
        canCreate={false}
        onCreateRoom={() => undefined}
      />

      <section
        aria-label="Workspace selection"
        className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
      >
        <div className="min-w-0">
          <p className="body-sm-medium font-semibold text-foreground">
            Workspace
          </p>
          <p className="body-xs-regular mt-0.5 text-muted-foreground">
            Rooms are loaded from the selected workspace using the documented
            workspaces API.
          </p>
        </div>

        <div className="w-full sm:w-72">
          <Select
            value={effectiveSelectedId}
            onValueChange={(value) => {
              if (typeof value === "string") {
                setOpenRoomNotice(null);
                setSelectedWorkspaceId(value);
              }
            }}
          >
            <SelectTrigger
              aria-label="Choose a workspace"
              className="h-11! w-full rounded-lg border-input"
            >
              <span className="truncate">
                {selectedSummary ? getWorkspaceName(selectedSummary) : "Workspace"}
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
      </section>

      {openRoomNotice ? (
        <p
          role="status"
          className="body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
        >
          {openRoomNotice}
        </p>
      ) : null}

      {detailQuery.isError && !detailQuery.data ? (
        <WorkspacesErrorState
          title={
            isApiError(detailQuery.error) && detailQuery.error.status === 401
              ? "Session expired"
              : "Unable to load workspace rooms"
          }
          message={getWorkspacesLoadErrorMessage(detailQuery.error)}
          isUnauthorized={
            isApiError(detailQuery.error) && detailQuery.error.status === 401
          }
          onRetry={() => {
            void workspacesQuery.refetch();
            void detailQuery.refetch();
          }}
          isRetrying={detailQuery.isFetching}
        />
      ) : detailQuery.isPending ? (
        <div className="rounded-2xl border border-border bg-card px-6 py-10 text-center">
          <p className="body-sm-regular text-muted-foreground">
            Loading workspace rooms…
          </p>
        </div>
      ) : detailWorkspace ? (
        <>
          {detailQuery.isError ? (
            <DashboardErrorState
              compact
              title="Couldn't refresh workspace rooms"
              message={getWorkspacesLoadErrorMessage(detailQuery.error)}
              onRetry={() => void detailQuery.refetch()}
              isRetrying={detailQuery.isFetching}
            />
          ) : null}

          <LiveWorkspaceRooms
            key={detailWorkspace.id}
            organizationId={organizationId}
            workspace={detailWorkspace}
            canManage={canManageRooms}
            onOpenRoom={(room) =>
              setOpenRoomNotice(
                `Opening "${getRoomName(
                  room,
                )}" requires the live virtual office world server, which is not connected in this screen yet.`,
              )
            }
          />
        </>
      ) : null}
    </div>
  );
}
