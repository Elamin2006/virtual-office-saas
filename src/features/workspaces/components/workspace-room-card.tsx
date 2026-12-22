"use client";

import {
  Camera,
  DoorOpen,
  Mic,
  MonitorUp,
  Pencil,
  Radio,
  Trash2,
  Users,
} from "lucide-react";

import { RoomIllustration } from "@/features/rooms/components/room-illustration";
import type { WorkspaceRoom } from "@/features/workspaces/api/workspaces-api";
import {
  formatRoomBounds,
  getRoomIllustrationTone,
  getRoomMembersLabel,
  getRoomName,
  getRoomPrivacyLabel,
} from "@/features/workspaces/lib/workspace-display";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const ACTION_BUTTON_CLASSES =
  "body-sm-medium inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-card px-3.5 text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-50 dark:border-border";

interface WorkspaceRoomCardProps {
  room: WorkspaceRoom;
  canManage: boolean;
  onEdit: (room: WorkspaceRoom) => void;
  onDelete: (room: WorkspaceRoom) => void;
  onOpenRoom?: (room: WorkspaceRoom) => void;
}

export function WorkspaceRoomCard({
  room,
  canManage,
  onEdit,
  onDelete,
  onOpenRoom,
}: WorkspaceRoomCardProps) {
  const titleId = `workspace-room-${room.id}-title`;
  const name = getRoomName(room);
  const members = getRoomMembersLabel(room);
  const features: Array<{ label: string; enabled: boolean; icon: typeof Mic }> = [
    { label: "Microphone", enabled: room.microphone_allowed, icon: Mic },
    { label: "Camera", enabled: room.camera_allowed, icon: Camera },
    {
      label: "Screen share",
      enabled: room.screen_share_allowed,
      icon: MonitorUp,
    },
    { label: "Recording", enabled: room.recording_allowed, icon: Radio },
  ];
  const isPrivate = room.privacy === "private";

  return (
    <article
      aria-labelledby={titleId}
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-300 bg-card dark:border-border"
    >
      <RoomIllustration tone={getRoomIllustrationTone(room)} />

      <div className="flex flex-1 flex-col gap-3 px-4 pt-5 pb-6">
        <div className="flex items-start justify-between gap-3">
          <h3
            id={titleId}
            className="body-md-medium min-w-0 font-semibold break-words text-foreground"
          >
            {name}
          </h3>

          <span
            className={cn(
              "body-xs-medium inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 whitespace-nowrap",
              isPrivate
                ? "bg-[#F5F0F0] text-[#C42B2B] dark:bg-rose-500/15 dark:text-rose-200"
                : "bg-[#EFF5F3] text-[#0F7B54] dark:bg-emerald-500/15 dark:text-emerald-200",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 shrink-0 rounded-full",
                isPrivate
                  ? "bg-[#CA4444] dark:bg-rose-400"
                  : "bg-[#0EA371] dark:bg-emerald-400",
              )}
            />
            {getRoomPrivacyLabel(room.privacy)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <span className="body-xs-regular text-muted-foreground">
            {formatRoomBounds(room.bounds)}
          </span>

          {room.floor ? (
            <span className="body-xs-regular text-muted-foreground">
              · Floor {room.floor}
            </span>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {room.guests_allowed ? (
            <span className="body-xs-medium inline-flex items-center gap-1 rounded-full bg-[#F8EFE3] px-2.5 py-1 text-[#B45309] dark:bg-amber-500/15 dark:text-amber-200">
              <DoorOpen aria-hidden="true" className="size-3" />
              Guests allowed
            </span>
          ) : null}

          {features
            .filter((feature) => feature.enabled)
            .map((feature) => {
              const Icon = feature.icon;

              return (
                <span
                  key={feature.label}
                  className="body-xs-regular inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 px-2.5 py-1 text-muted-foreground"
                >
                  <Icon aria-hidden="true" className="size-3" />
                  {feature.label}
                </span>
              );
            })}
        </div>

        {isPrivate ? (
          <p className="body-xs-regular flex items-start gap-1.5 text-muted-foreground">
            <Users aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
            <span>
              {members.length > 0
                ? `Members: ${members.join(", ")}`
                : "No members listed for this private room."}
            </span>
          </p>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
          {onOpenRoom ? (
            <button
              type="button"
              onClick={() => onOpenRoom(room)}
              aria-label={`Open room ${name}`}
              className={cn(ACTION_BUTTON_CLASSES, FOCUS_RING_CLASSES)}
            >
              Open room
            </button>
          ) : null}

          {canManage ? (
            <>
              <button
                type="button"
                onClick={() => onEdit(room)}
                aria-label={`Edit room ${name}`}
                className={cn(ACTION_BUTTON_CLASSES, FOCUS_RING_CLASSES)}
              >
                <Pencil aria-hidden="true" className="size-3.5" />
                Edit
              </button>

              <button
                type="button"
                onClick={() => onDelete(room)}
                aria-label={`Delete room ${name}`}
                className={cn(
                  "body-sm-medium inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-destructive/30 bg-destructive/5 px-3.5 text-destructive transition-colors hover:bg-destructive/10",
                  FOCUS_RING_CLASSES,
                )}
              >
                <Trash2 aria-hidden="true" className="size-3.5" />
                Delete
              </button>
            </>
          ) : null}
        </div>
      </div>
    </article>
  );
}
