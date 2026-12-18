"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

interface DisconnectDriveDialogProps {
  onClose: () => void;
  onConfirm: () => void;
}

export function DisconnectDriveDialog({
  onClose,
  onConfirm,
}: DisconnectDriveDialogProps) {
  function handleOpenChange(open: boolean) {
    if (!open) {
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

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="48"
            onClick={onClose}
            className="h-10! w-auto! rounded-lg border-border px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
          >
            Keep Connected
          </Button>

          <Button
            type="button"
            variant="destructive"
            size="48"
            onClick={onConfirm}
            className="h-10! w-auto! rounded-lg bg-destructive px-5 text-base! font-medium! text-white hover:bg-destructive/90"
          >
            Disconnect
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
