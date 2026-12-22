"use client";

import { DoorClosed, Map, Pencil, Trash2 } from "lucide-react";

import type { WorkspaceRecord } from "@/features/workspaces/api/workspaces-api";
import {
  formatMapDimensions,
  formatWorkspaceDateTime,
  getWorkspaceName,
  getWorkspaceRooms,
} from "@/features/workspaces/lib/workspace-display";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface WorkspaceCardProps {
  workspace: WorkspaceRecord;
  isSelected: boolean;
  canManage: boolean;
  timeZone?: string | null;
  onSelect: (workspace: WorkspaceRecord) => void;
  onEdit: (workspace: WorkspaceRecord) => void;
  onDelete: (workspace: WorkspaceRecord) => void;
}

export function WorkspaceCard({
  workspace,
  isSelected,
  canManage,
  timeZone,
  onSelect,
  onEdit,
  onDelete,
}: WorkspaceCardProps) {
  const name = getWorkspaceName(workspace);
  const rooms = getWorkspaceRooms(workspace);
  const updatedAt = formatWorkspaceDateTime(workspace.updated_at, timeZone);
  const titleId = `workspace-${workspace.id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        "flex min-w-0 flex-col gap-4 rounded-2xl border bg-card p-5 transition-colors sm:p-6",
        isSelected
          ? "border-[var(--action-primary-default)] ring-1 ring-[var(--action-primary-default)]"
          : "border-border",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2
            id={titleId}
            className="body-md-medium truncate font-semibold text-foreground"
          >
            {name}
          </h2>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            {formatMapDimensions(workspace.map)}
            {workspace.map.theme.trim().length > 0
              ? ` · ${workspace.map.theme.trim()} theme`
              : ""}
          </p>
        </div>

        {isSelected ? (
          <span className="body-xs-medium inline-flex shrink-0 items-center rounded-full bg-[#EFF2F9] px-2.5 py-1 text-[#2346A8] dark:bg-blue-500/15 dark:text-blue-200">
            Selected
          </span>
        ) : null}
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-muted/50 px-3 py-2.5">
          <dt className="body-xs-regular text-muted-foreground">Rooms</dt>
          <dd className="body-md-medium mt-0.5 font-semibold text-foreground">
            {rooms.length}
          </dd>
        </div>

        <div className="rounded-xl bg-muted/50 px-3 py-2.5">
          <dt className="body-xs-regular text-muted-foreground">Obstacles</dt>
          <dd className="body-md-medium mt-0.5 font-semibold text-foreground">
            {workspace.map.obstacles.length}
          </dd>
        </div>

        <div className="rounded-xl bg-muted/50 px-3 py-2.5">
          <dt className="body-xs-regular text-muted-foreground">Furniture</dt>
          <dd className="body-md-medium mt-0.5 font-semibold text-foreground">
            {workspace.map.furniture.length}
          </dd>
        </div>

        <div className="rounded-xl bg-muted/50 px-3 py-2.5">
          <dt className="body-xs-regular text-muted-foreground">Spawn</dt>
          <dd className="body-md-medium mt-0.5 font-semibold text-foreground tabular-nums">
            {workspace.map.spawn.x}, {workspace.map.spawn.y}
          </dd>
        </div>
      </dl>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="body-xs-regular inline-flex items-center gap-1.5 text-muted-foreground">
          <Map aria-hidden="true" className="size-3.5" />
          {workspace.map.width}×{workspace.map.height} tiles
        </span>

        {updatedAt ? (
          <span className="body-xs-regular text-muted-foreground">
            Updated {updatedAt}
          </span>
        ) : null}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onSelect(workspace)}
          aria-pressed={isSelected}
          className={cn(
            "body-sm-medium inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-card px-3.5 text-foreground transition-colors hover:bg-muted dark:border-border",
            FOCUS_RING_CLASSES,
          )}
        >
          <DoorClosed aria-hidden="true" className="size-4" />
          {isSelected ? "Managing rooms" : "Manage rooms"}
        </button>

        {canManage ? (
          <>
            <button
              type="button"
              onClick={() => onEdit(workspace)}
              aria-label={`Edit workspace ${name}`}
              className={cn(
                "body-sm-medium inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-card px-3.5 text-foreground transition-colors hover:bg-muted dark:border-border",
                FOCUS_RING_CLASSES,
              )}
            >
              <Pencil aria-hidden="true" className="size-3.5" />
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(workspace)}
              aria-label={`Delete workspace ${name}`}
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
    </article>
  );
}
