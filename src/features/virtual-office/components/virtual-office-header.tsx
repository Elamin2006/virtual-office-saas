import { UserPlus } from "lucide-react";

import { cn } from "@/lib/utils";

interface VirtualOfficeHeaderProps {
  onInvite?: () => void;
}

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

export function VirtualOfficeHeader({ onInvite }: VirtualOfficeHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-heading-32 font-bold tracking-tight text-foreground">
          Virtual office
        </h1>

        <p className="body-sm-regular mt-1.5 text-muted-foreground">
          Masar HQ · static prototype preview — presence and audio are not
          connected
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          disabled
          title="Reset view is not available in this static prototype."
          className={cn(
            "body-sm-medium inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-card disabled:hover:text-muted-foreground",
            FOCUS_RING_CLASSES,
          )}
        >
          Reset view
        </button>

        {onInvite ? (
          <button
            type="button"
            onClick={onInvite}
            className={cn(
              "button-primary body-sm-medium inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 transition",
              FOCUS_RING_CLASSES,
            )}
          >
            <UserPlus aria-hidden="true" className="size-4" />
            Invite
          </button>
        ) : null}
      </div>
    </header>
  );
}
