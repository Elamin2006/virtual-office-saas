"use client";

import { useState } from "react";

import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS } from "@/lib/authorization/permissions";
import type {
  CreateRoomPayload,
  WorkspaceRecord,
  WorkspaceRoom,
  WorkspaceRoomMember,
} from "@/features/workspaces/api/workspaces-api";
import { RoomDeleteDialog } from "@/features/workspaces/components/room-delete-dialog";
import { RoomFormDialog } from "@/features/workspaces/components/room-form-dialog";
import { WorkspaceCard } from "@/features/workspaces/components/workspace-card";
import { WorkspaceDeleteDialog } from "@/features/workspaces/components/workspace-delete-dialog";
import {
  WorkspaceFormDialog,
  type WorkspaceFormSubmitPayload,
} from "@/features/workspaces/components/workspace-form-dialog";
import { WorkspaceRoomCard } from "@/features/workspaces/components/workspace-room-card";
import { WorkspacesPageHeader } from "@/features/workspaces/components/workspaces-page-header";
import {
  WORKSPACES_DEMO_MEMBERS,
  WORKSPACES_DEMO_ORGANIZATION_NAME,
  WORKSPACES_DEMO_WORKSPACES,
} from "@/features/workspaces/data/workspaces-mock";
import {
  formatMapDimensions,
  getRoomName,
  getWorkspaceName,
  getWorkspaceRooms,
} from "@/features/workspaces/lib/workspace-display";

type WorkspaceDialogState =
  | { mode: "create" }
  | { mode: "edit"; workspace: WorkspaceRecord }
  | null;

type RoomDialogState =
  | { mode: "create" }
  | { mode: "edit"; room: WorkspaceRoom }
  | null;

function cloneWorkspace(workspace: WorkspaceRecord): WorkspaceRecord {
  return {
    ...workspace,
    map: {
      ...workspace.map,
      spawn: { ...workspace.map.spawn },
      obstacles: workspace.map.obstacles.map((obstacle) => ({ ...obstacle })),
      furniture: workspace.map.furniture.map((furniture) => ({
        ...furniture,
      })),
    },
    rooms: (workspace.rooms ?? []).map((room) => ({
      ...room,
      bounds: { ...room.bounds },
      members: (room.members ?? []).map((member) => ({ ...member })),
    })),
  };
}

function createInitialWorkspaces(): WorkspaceRecord[] {
  return WORKSPACES_DEMO_WORKSPACES.map(cloneWorkspace);
}

function getMembersForRoom(
  payload: CreateRoomPayload,
): WorkspaceRoomMember[] {
  if (payload.privacy !== "private") {
    return [];
  }

  const selectedIds = payload.member_ids ?? [];

  return WORKSPACES_DEMO_MEMBERS.filter((member) =>
    selectedIds.includes(member.id),
  ).map((member) => ({ id: member.id, name: member.name }));
}

export function WorkspacesDemoPage() {
  const { hasPermission } = usePermissions();
  const canManageWorkspaces = hasPermission(PERMISSIONS.WORKSPACES_MANAGE);
  const canManageRooms = hasPermission(PERMISSIONS.ROOMS_MANAGE);

  const [workspaces, setWorkspaces] =
    useState<WorkspaceRecord[]>(createInitialWorkspaces);
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<string | null>(
    WORKSPACES_DEMO_WORKSPACES[0]?.id ?? null,
  );
  const [workspaceDialog, setWorkspaceDialog] =
    useState<WorkspaceDialogState>(null);
  const [deleteWorkspaceTarget, setDeleteWorkspaceTarget] =
    useState<WorkspaceRecord | null>(null);
  const [roomDialog, setRoomDialog] = useState<RoomDialogState>(null);
  const [deleteRoomTarget, setDeleteRoomTarget] = useState<WorkspaceRoom | null>(
    null,
  );
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const effectiveSelectedId =
    selectedWorkspaceId &&
    workspaces.some((workspace) => workspace.id === selectedWorkspaceId)
      ? selectedWorkspaceId
      : (workspaces[0]?.id ?? null);
  const selectedWorkspace =
    workspaces.find((workspace) => workspace.id === effectiveSelectedId) ?? null;
  const selectedRooms = selectedWorkspace
    ? getWorkspaceRooms(selectedWorkspace)
    : [];

  function openCreateWorkspaceDialog() {
    setDemoNotice(null);
    setWorkspaceDialog({ mode: "create" });
  }

  function openEditWorkspaceDialog(workspace: WorkspaceRecord) {
    setDemoNotice(null);
    setWorkspaceDialog({ mode: "edit", workspace });
  }

  async function handleWorkspaceSubmit(payload: WorkspaceFormSubmitPayload) {
    if (!workspaceDialog) {
      return;
    }

    const now = new Date().toISOString();

    if (workspaceDialog.mode === "edit") {
      const workspaceId = workspaceDialog.workspace.id;

      setWorkspaces((current) =>
        current.map((workspace) =>
          workspace.id === workspaceId
            ? {
                ...workspace,
                name: payload.name,
                map: payload.map,
                updated_at: now,
              }
            : workspace,
        ),
      );

      setWorkspaceDialog(null);
      setDemoNotice(
        `Demo only: workspace "${payload.name}" was updated locally. No server change was made.`,
      );

      return;
    }

    const created: WorkspaceRecord = {
      id: `local-workspace-${Date.now()}`,
      name: payload.name,
      map: payload.map,
      rooms: [],
      created_at: now,
      updated_at: now,
    };

    setWorkspaces((current) => [...current, created]);
    setSelectedWorkspaceId(created.id);
    setWorkspaceDialog(null);
    setDemoNotice(
      `Demo only: workspace "${payload.name}" was added locally. No server change was made.`,
    );
  }

  function confirmDeleteWorkspace() {
    if (!deleteWorkspaceTarget) {
      return;
    }

    const target = deleteWorkspaceTarget;
    const name = getWorkspaceName(target);

    setWorkspaces((current) =>
      current.filter((workspace) => workspace.id !== target.id),
    );
    setDeleteWorkspaceTarget(null);

    if (target.id === effectiveSelectedId) {
      setSelectedWorkspaceId(null);
    }

    setDemoNotice(
      `Demo only: workspace "${name}" was removed locally. Nothing was deleted on the server.`,
    );
  }

  function openCreateRoomDialog() {
    if (!selectedWorkspace) {
      return;
    }

    setDemoNotice(null);
    setRoomDialog({ mode: "create" });
  }

  function openEditRoomDialog(room: WorkspaceRoom) {
    setDemoNotice(null);
    setRoomDialog({ mode: "edit", room });
  }

  async function handleRoomSubmit(payload: CreateRoomPayload) {
    if (!selectedWorkspace || !roomDialog) {
      return;
    }

    const workspaceId = selectedWorkspace.id;
    const now = new Date().toISOString();

    if (roomDialog.mode === "edit") {
      const roomId = roomDialog.room.id;

      setWorkspaces((current) =>
        current.map((workspace) =>
          workspace.id === workspaceId
            ? {
                ...workspace,
                rooms: (workspace.rooms ?? []).map((room) =>
                  room.id === roomId
                    ? {
                        ...room,
                        ...payload,
                        members: getMembersForRoom(payload),
                      }
                    : room,
                ),
                updated_at: now,
              }
            : workspace,
        ),
      );

      setRoomDialog(null);
      setDemoNotice(
        `Demo only: room "${payload.name}" was updated locally. The server enforces real room access.`,
      );

      return;
    }

    const createdRoom: WorkspaceRoom = {
      id: `local-room-${Date.now()}`,
      name: payload.name,
      privacy: payload.privacy,
      bounds: payload.bounds,
      guests_allowed: Boolean(payload.guests_allowed),
      microphone_allowed: Boolean(payload.microphone_allowed),
      camera_allowed: Boolean(payload.camera_allowed),
      screen_share_allowed: Boolean(payload.screen_share_allowed),
      recording_allowed: Boolean(payload.recording_allowed),
      members: getMembersForRoom(payload),
      floor: null,
      created_at: now,
    };

    setWorkspaces((current) =>
      current.map((workspace) =>
        workspace.id === workspaceId
          ? {
              ...workspace,
              rooms: [...(workspace.rooms ?? []), createdRoom],
              updated_at: now,
            }
          : workspace,
      ),
    );

    setRoomDialog(null);
    setDemoNotice(
      `Demo only: room "${payload.name}" was added locally. No server change was made.`,
    );
  }

  function confirmDeleteRoom() {
    if (!selectedWorkspace || !deleteRoomTarget) {
      return;
    }

    const workspaceId = selectedWorkspace.id;
    const target = deleteRoomTarget;
    const name = getRoomName(target);

    setWorkspaces((current) =>
      current.map((workspace) =>
        workspace.id === workspaceId
          ? {
              ...workspace,
              rooms: (workspace.rooms ?? []).filter(
                (room) => room.id !== target.id,
              ),
              updated_at: new Date().toISOString(),
            }
          : workspace,
      ),
    );

    setDeleteRoomTarget(null);
    setDemoNotice(
      `Demo only: room "${name}" was removed locally. Nothing was deleted on the server.`,
    );
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <WorkspacesPageHeader
        summary={`${workspaces.length} ${
          workspaces.length === 1 ? "workspace" : "workspaces"
        } in ${WORKSPACES_DEMO_ORGANIZATION_NAME}`}
        canCreate={canManageWorkspaces}
        onCreate={openCreateWorkspaceDialog}
      />

      <p
        role="note"
        className="body-xs-regular rounded-lg border border-amber-500/30 bg-amber-500/5 px-3.5 py-2.5 text-muted-foreground"
      >
        Demo preview — workspaces, maps, rooms, and permissions in this session
        are static mock data. No server changes are made.
      </p>

      {demoNotice ? (
        <p
          role="status"
          className="body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
        >
          {demoNotice}
        </p>
      ) : null}

      <section
        aria-label="Demo workspaces"
        className="rounded-2xl border border-border bg-card p-4 sm:p-6"
      >
        {workspaces.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center">
            <p className="body-md-medium font-semibold text-foreground">
              No workspaces yet
            </p>

            <p className="body-sm-regular mt-1 text-muted-foreground">
              {canManageWorkspaces
                ? "Create a demo workspace to preview its map and rooms."
                : "Workspaces created by organization admins will appear here."}
            </p>
          </div>
        ) : (
          <ul className="grid gap-5 lg:grid-cols-2">
            {workspaces.map((workspace) => (
              <li key={workspace.id} className="min-w-0">
                <WorkspaceCard
                  workspace={workspace}
                  isSelected={workspace.id === effectiveSelectedId}
                  canManage={canManageWorkspaces}
                  onSelect={(target) => {
                    setDemoNotice(null);
                    setSelectedWorkspaceId(target.id);
                  }}
                  onEdit={openEditWorkspaceDialog}
                  onDelete={(target) => {
                    setDemoNotice(null);
                    setDeleteWorkspaceTarget(target);
                  }}
                />
              </li>
            ))}
          </ul>
        )}

      </section>

      {selectedWorkspace ? (
        <section
          aria-label={`Rooms in ${getWorkspaceName(selectedWorkspace)}`}
          className="rounded-2xl border border-border bg-card p-4 sm:p-6"
        >
          <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-heading-24 font-bold tracking-tight text-foreground">
                Rooms in {getWorkspaceName(selectedWorkspace)}
              </h2>

              <p className="body-sm-regular mt-1 text-muted-foreground">
                {selectedRooms.length}{" "}
                {selectedRooms.length === 1 ? "room" : "rooms"} ·{" "}
                {formatMapDimensions(selectedWorkspace.map)} ·{" "}
                {selectedWorkspace.map.obstacles.length} obstacles ·{" "}
                {selectedWorkspace.map.furniture.length} furniture
              </p>
            </div>

            {canManageRooms ? (
              <button
                type="button"
                onClick={openCreateRoomDialog}
                className="button-primary body-md-medium inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-5 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]"
              >
                New room
              </button>
            ) : null}
          </header>

          {selectedRooms.length === 0 ? (
            <div className="mt-5 rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center">
              <p className="body-md-medium font-semibold text-foreground">
                No rooms in this workspace yet
              </p>

              <p className="body-sm-regular mt-1 text-muted-foreground">
                {canManageRooms
                  ? "Create a demo room and set its bounds, privacy, and permissions."
                  : "Rooms created by organization admins will appear here."}
              </p>
            </div>
          ) : (
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {selectedRooms.map((room) => (
                <li key={room.id} className="min-w-0">
                  <WorkspaceRoomCard
                    room={room}
                    canManage={canManageRooms}
                    onEdit={openEditRoomDialog}
                    onDelete={(target) => {
                      setDemoNotice(null);
                      setDeleteRoomTarget(target);
                    }}
                    onOpenRoom={(target) =>
                      setDemoNotice(
                        `Demo only: "${getRoomName(target)}" was not joined. Entering rooms requires the live world server.`,
                      )
                    }
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <DashboardErrorState
          title="No workspace selected"
          message="Select or create a demo workspace to preview its rooms."
        />
      )}

      {workspaceDialog ? (
        <WorkspaceFormDialog
          key={
            workspaceDialog.mode === "edit"
              ? `edit-${workspaceDialog.workspace.id}`
              : "create"
          }
          mode={workspaceDialog.mode}
          initialWorkspace={
            workspaceDialog.mode === "edit"
              ? workspaceDialog.workspace
              : null
          }
          onClose={() => setWorkspaceDialog(null)}
          onSubmit={handleWorkspaceSubmit}
        />
      ) : null}

      {deleteWorkspaceTarget ? (
        <WorkspaceDeleteDialog
          key={deleteWorkspaceTarget.id}
          workspaceName={getWorkspaceName(deleteWorkspaceTarget)}
          roomsCount={getWorkspaceRooms(deleteWorkspaceTarget).length}
          isPending={false}
          errorMessage={null}
          onClose={() => setDeleteWorkspaceTarget(null)}
          onConfirm={confirmDeleteWorkspace}
        />
      ) : null}

      {selectedWorkspace && roomDialog ? (
        <RoomFormDialog
          key={
            roomDialog.mode === "edit"
              ? `edit-${roomDialog.room.id}`
              : `create-${selectedWorkspace.id}`
          }
          mode={roomDialog.mode}
          initialRoom={roomDialog.mode === "edit" ? roomDialog.room : null}
          workspaceName={getWorkspaceName(selectedWorkspace)}
          memberOptions={WORKSPACES_DEMO_MEMBERS}
          isLoadingMembers={false}
          membersError={null}
          onClose={() => setRoomDialog(null)}
          onSubmit={handleRoomSubmit}
        />
      ) : null}

      {selectedWorkspace && deleteRoomTarget ? (
        <RoomDeleteDialog
          key={deleteRoomTarget.id}
          roomName={getRoomName(deleteRoomTarget)}
          workspaceName={getWorkspaceName(selectedWorkspace)}
          isPending={false}
          errorMessage={null}
          onClose={() => setDeleteRoomTarget(null)}
          onConfirm={confirmDeleteRoom}
        />
      ) : null}
    </div>
  );
}
