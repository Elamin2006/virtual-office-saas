"use client";

import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface RoomsPageHeaderProps {
  summary?: string;
  canCreate?: boolean;
  onCreateRoom: () => void;
}

export function RoomsPageHeader({
  summary = "Masar HQ workspace · room access is enforced by the server",
  canCreate = true,
  onCreateRoom,
}: RoomsPageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-heading-32 font-bold tracking-tight text-foreground">
          Rooms
        </h1>

        <p className="body-sm-regular mt-1.5 text-muted-foreground">
          {summary}
        </p>
      </div>

      {canCreate ? (
        <button
          type="button"
          onClick={onCreateRoom}
          className={cn(
            "button-primary body-md-medium inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-6 transition",
            FOCUS_RING_CLASSES,
          )}
        >
          <Plus aria-hidden="true" className="size-4" strokeWidth={2} />
          New room
        </button>
      ) : null}
    </header>
  );
}
