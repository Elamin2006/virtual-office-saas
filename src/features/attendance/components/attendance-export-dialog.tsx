"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type CopyState = "idle" | "copied" | "error";

interface AttendanceExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  csv: string;
}

export function AttendanceExportDialog({
  open,
  onOpenChange,
  csv,
}: AttendanceExportDialogProps) {
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }

      setCopyState("idle");
    }

    onOpenChange(nextOpen);
  }

  async function handleCopy() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API is unavailable.");
      }

      await navigator.clipboard.writeText(csv);

      setCopyState("copied");

      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }

      resetTimerRef.current = window.setTimeout(() => {
        setCopyState("idle");
        resetTimerRef.current = null;
      }, 2200);
    } catch {
      setCopyState("error");
    }
  }

  const copyLabel =
    copyState === "copied"
      ? "Copied"
      : copyState === "error"
        ? "Copy failed"
        : "Copy CSV";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogTitle>CSV ready</DialogTitle>

        <DialogDescription className="mt-1.5">
          Copy it into a spreadsheet. Respects your role and timezone.
        </DialogDescription>

        <div className="mt-5 max-h-82.5 overflow-y-auto rounded-xl bg-muted p-5">
          <pre className="font-mono text-sm leading-6 wrap-break-word whitespace-pre-wrap text-foreground">
            {csv}
          </pre>
        </div>

        <p
          role="status"
          aria-live="polite"
          className={cn(
            "body-xs-regular mt-2",
            copyState === "error" ? "text-destructive" : "sr-only",
          )}
        >
          {copyState === "copied"
            ? "CSV copied to clipboard."
            : copyState === "error"
              ? "Couldn’t copy automatically. Select the CSV text above and copy it manually."
              : ""}
        </p>

        <div className="mt-4 flex items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="48"
            onClick={() => handleOpenChange(false)}
            className="h-10! w-auto! rounded-lg border-border px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
          >
            Close
          </Button>

          <Button
            type="button"
            size="48"
            onClick={handleCopy}
            className="h-10! w-auto! rounded-lg px-5 text-base! font-medium!"
          >
            {copyLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
