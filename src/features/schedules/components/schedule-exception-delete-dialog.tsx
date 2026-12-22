"use client";

import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

interface ScheduleExceptionDeleteDialogProps {
  exceptionLabel: string;
  isPending: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function ScheduleExceptionDeleteDialog({
  exceptionLabel,
  isPending,
  errorMessage,
  onClose,
  onConfirm,
}: ScheduleExceptionDeleteDialogProps) {
  function handleOpenChange(open: boolean) {
    if (!open && !isPending) {
      onClose();
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md">
        <DialogTitle className="text-heading-24">
          Delete schedule exception?
        </DialogTitle>

        <DialogDescription className="mt-1.5">
          &ldquo;{exceptionLabel}&rdquo; will be permanently removed. Affected
          sessions will return to their generated state based on the schedule.
          This action cannot be undone.
        </DialogDescription>

        {errorMessage ? (
          <p
            role="alert"
            className="body-sm-medium mt-4 rounded-lg bg-destructive/10 px-3.5 py-3 text-destructive"
          >
            {errorMessage}
          </p>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="48"
            disabled={isPending}
            onClick={onClose}
            className="h-10! w-auto! rounded-lg border-border px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
          >
            Cancel
          </Button>

          <Button
            type="button"
            variant="destructive"
            size="48"
            disabled={isPending}
            aria-busy={isPending}
            onClick={onConfirm}
            className="h-10! w-auto! rounded-lg bg-destructive px-5 text-base! font-medium! text-white hover:bg-destructive/90 disabled:opacity-60"
          >
            {isPending ? (
              <>
                <LoaderCircle aria-hidden="true" className="animate-spin" />
                Deleting…
              </>
            ) : (
              "Delete exception"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
