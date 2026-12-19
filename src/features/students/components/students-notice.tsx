"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface StudentsNoticeProps {
  message: string | null;
  onDismiss: () => void;
}

export function StudentsNotice({ message, onDismiss }: StudentsNoticeProps) {
  if (!message) return null;

  return (
    <div role="status" className="flex items-start justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
      <span>{message}</span>
      <button
        type="button"
        aria-label="Dismiss notice"
        onClick={onDismiss}
        className={cn("rounded p-0.5 hover:bg-muted", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]")}
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
