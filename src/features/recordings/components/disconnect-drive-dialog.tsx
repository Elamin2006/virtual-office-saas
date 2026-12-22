"use client";

import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

interface DisconnectDriveDialogProps {
  isPending?: boolean;
  errorMessage?: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function DisconnectDriveDialog({
  isPending = false,
  errorMessage = null,
  onClose,
  onConfirm,
}: DisconnectDriveDialogProps) {
  function handleOpenChange(open: boolean) {
    if (!open && !isPending) {
      onClose();
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogTitle>Disconnect Google Drive?</DialogTitle>

        <DialogDescription className="mt-1.5 max-w-md">
          New recordings will wait as Pending until you reconnect. Files
          already in Drive stay there.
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
            onClick={onClose}
            disabled={isPending}
            className="h-10! w-auto! rounded-lg border-border px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
          >
            Keep Connected
          </Button>

          <Button
            type="button"
            variant="destructive"
            size="48"
            onClick={onConfirm}
            disabled={isPending}
            aria-busy={isPending}
            className="h-10! w-auto! rounded-lg bg-destructive px-5 text-base! font-medium! text-white hover:bg-destructive/90 disabled:opacity-60"
          >
            {isPending ? (
              <>
                <LoaderCircle aria-hidden="true" className="animate-spin" />
                Disconnecting…
              </>
            ) : (
              "Disconnect"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
