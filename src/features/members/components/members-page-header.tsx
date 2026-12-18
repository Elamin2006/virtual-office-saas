"use client";

import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface MembersPageHeaderProps {
  summary: string;
  canInvite: boolean;
  onInvite: () => void;
}

export function MembersPageHeader({
  summary,
  canInvite,
  onInvite,
}: MembersPageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-heading-32 font-bold tracking-tight text-foreground">
          Members
        </h1>

        <p className="body-sm-regular mt-1.5 text-muted-foreground">
          {summary}
        </p>
      </div>

      {canInvite ? (
        <button
          type="button"
          onClick={onInvite}
          className={cn(
            "button-primary body-md-medium inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-5 transition",
            FOCUS_RING_CLASSES,
          )}
        >
          <Plus aria-hidden="true" className="size-4" strokeWidth={2} />
          Invite member
        </button>
      ) : null}
    </header>
  );
}
