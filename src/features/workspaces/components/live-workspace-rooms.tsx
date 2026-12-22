"use client";

import { useQueryClient } from "@tanstack/react-query";
import { CircleCheck, Plus } from "lucide-react";
import { useEffect, useState } from "react";

import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import type {
  CreateRoomPayload,
  WorkspaceRecord,
  WorkspaceRoom,
} from "@/features/workspaces/api/workspaces-api";
import { RoomDeleteDialog } from "@/features/workspaces/components/room-delete-dialog";
import { RoomFormDialog } from "@/features/workspaces/components/room-form-dialog";
import { WorkspaceRoomCard } from "@/features/workspaces/components/workspace-room-card";
import {
  useCreateRoom,
  useDeleteRoom,
  useUpdateRoom,
  useWorkspaceMemberOptions,
} from "@/features/workspaces/hooks/use-workspaces";
import {
  formatMapDimensions,
  getOrganizationMemberLabel,
  getRoomActionErrorMessage,
  getRoomName,
  getWorkspaceName,
  getWorkspaceRooms,
} from "@/features/workspaces/lib/workspace-display";
import { isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

type RoomDialogState =
  | { mode: "create" }
  | { mode: "edit"; room: WorkspaceRoom }
  | null;

interface LiveWorkspaceRoomsProps {
  organizationId: string;
  workspace: WorkspaceRecord;
  canManage: boolean;
  onOpenRoom?: (room: WorkspaceRoom) => void;
}

export function LiveWorkspaceRooms({
  organizationId,
  workspace,
  canManage,
  onOpenRoom,
}: LiveWorkspaceRoomsProps) {
  const queryClient = useQueryClient();
  const workspaceName = getWorkspaceName(workspace);
  const rooms = getWorkspaceRooms(workspace);

  const [roomDialog, setRoomDialog] = useState<RoomDialogState>(null);
  const [deleteTarget, setDeleteTarget] = useState<WorkspaceRoom | null>(null);
  const [deleteDialogError, setDeleteDialogError] = useState<string | null>(
    null,
  );
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const createRoomMutation = useCreateRoom(organizationId);
  const updateRoomMutation = useUpdateRoom(organizationId);
  const deleteRoomMutation = useDeleteRoom(organizationId);

  const memberOptionsQuery = useWorkspaceMemberOptions(
    organizationId,
    canManage && roomDialog !== null,
  );

  const memberOptions = (memberOptionsQuery.data ?? []).map((member) => ({
    id: member.id,
    name: getOrganizationMemberLabel(member),
  }));

  const unauthorizedError = [
    memberOptionsQuery.error,
    createRoomMutation.error,
    updateRoomMutation.error,
    deleteRoomMutation.error,
  ].find((error) => isApiError(error) && error.status === 401);

  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  function clearFeedback() {
    setSuccessMessage(null);
  }

  function openCreateDialog() {
    if (!canManage) {
      return;
    }

    clearFeedback();
    setRoomDialog({ mode: "create" });
  }

  function openEditDialog(room: WorkspaceRoom) {
    if (!canManage) {
      return;
    }

    clearFeedback();
    setRoomDialog({ mode: "edit", room });
  }

  function closeRoomDialog() {
    if (createRoomMutation.isPending || updateRoomMutation.isPending) {
      return;
    }

    setRoomDialog(null);
  }

  async function handleRoomSubmit(payload: CreateRoomPayload) {
    if (!roomDialog) {
      return;
    }

    clearFeedback();

    if (roomDialog.mode === "edit") {
      const roomId = roomDialog.room.id;

      await updateRoomMutation.mutateAsync({
        workspaceId: workspace.id,
        roomId,
        payload,
      });

      setRoomDialog(null);
      setSuccessMessage(
        `Room "${payload.name}" was updated in ${workspaceName}.`,
      );

      return;
    }

    await createRoomMutation.mutateAsync({
      workspaceId: workspace.id,
      payload,
    });

    setRoomDialog(null);
    setSuccessMessage(
      `Room "${payload.name}" was created in ${workspaceName}.`,
    );
  }

  function openDeleteDialog(room: WorkspaceRoom) {
    if (!canManage) {
      return;
    }

    clearFeedback();
    setDeleteDialogError(null);
    setDeleteTarget(room);
  }

  function closeDeleteDialog() {
    if (deleteRoomMutation.isPending) {
      return;
    }

    setDeleteTarget(null);
    setDeleteDialogError(null);
  }

  function confirmDeleteRoom() {
    if (!deleteTarget || deleteRoomMutation.isPending) {
      return;
    }

    const target = deleteTarget;
    const name = getRoomName(target);

    setDeleteDialogError(null);
    setSuccessMessage(null);

    deleteRoomMutation.mutate(
      { workspaceId: workspace.id, roomId: target.id },
      {
        onSuccess: () => {
          setDeleteTarget(null);
          setSuccessMessage(`Room "${name}" was deleted from ${workspaceName}.`);
        },
        onError: (error) => {
          setDeleteDialogError(
            getRoomActionErrorMessage(
              error,
              "We couldn't delete that room. Please try again.",
            ),
          );
        },
      },
    );
  }

  return (
    <section
      aria-label={`Rooms in ${workspaceName}`}
      className="rounded-2xl border border-border bg-card p-4 sm:p-6"
    >
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-heading-24 font-bold tracking-tight text-foreground">
            Rooms in {workspaceName}
          </h2>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            {rooms.length} {rooms.length === 1 ? "room" : "rooms"} ·{" "}
            {formatMapDimensions(workspace.map)} ·{" "}
            {workspace.map.obstacles.length} obstacles ·{" "}
            {workspace.map.furniture.length} furniture
          </p>
        </div>

        {canManage ? (
          <button
            type="button"
            onClick={openCreateDialog}
            className={cn(
              "button-primary body-md-medium inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-5 transition",
              FOCUS_RING_CLASSES,
            )}
          >
            <Plus aria-hidden="true" className="size-4" strokeWidth={2} />
            New room
          </button>
        ) : null}
      </header>

      {successMessage ? (
        <p
          role="status"
          className="body-sm-medium mt-4 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200"
        >
          <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{successMessage}</span>
        </p>
      ) : null}

      {rooms.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center">
          <p className="body-md-medium font-semibold text-foreground">
            No rooms in this workspace yet
          </p>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            {canManage
              ? "Create a room and set its bounds, privacy, and permissions."
              : "Rooms created by organization admins will appear here."}
          </p>
        </div>
      ) : (
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {rooms.map((room) => (
            <li key={room.id} className="min-w-0">
              <WorkspaceRoomCard
                room={room}
                canManage={canManage}
                onEdit={openEditDialog}
                onDelete={openDeleteDialog}
                onOpenRoom={onOpenRoom}
              />
            </li>
          ))}
        </ul>
      )}

      {roomDialog ? (
        <RoomFormDialog
          key={
            roomDialog.mode === "edit"
              ? `edit-${roomDialog.room.id}`
              : `create-${workspace.id}`
          }
          mode={roomDialog.mode}
          initialRoom={
            roomDialog.mode === "edit" ? roomDialog.room : null
          }
          workspaceName={workspaceName}
          memberOptions={memberOptions}
          isLoadingMembers={memberOptionsQuery.isPending}
          membersError={
            memberOptionsQuery.isError
              ? "Organization members could not be loaded, so the member list is unavailable."
              : null
          }
          onClose={closeRoomDialog}
          onSubmit={handleRoomSubmit}
        />
      ) : null}

      {deleteTarget ? (
        <RoomDeleteDialog
          key={deleteTarget.id}
          roomName={getRoomName(deleteTarget)}
          workspaceName={workspaceName}
          isPending={deleteRoomMutation.isPending}
          errorMessage={deleteDialogError}
          onClose={closeDeleteDialog}
          onConfirm={confirmDeleteRoom}
        />
      ) : null}
    </section>
  );
}
