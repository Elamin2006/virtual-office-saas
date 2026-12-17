"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

interface PreferencesDeleteDataDialogProps {
  onClose: () => void;
  onConfirm: () => void;
}

export function PreferencesDeleteDataDialog({
  onClose,
  onConfirm,
}: PreferencesDeleteDataDialogProps) {
  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md">
        <DialogTitle>Delete attendance data?</DialogTitle>

        <DialogDescription className="mt-1.5">
          Attendance data older than one year will be permanently deleted. This
          can&rsquo;t be undone, and it&rsquo;s recorded in the audit log. Demo
          only — no data is deleted in this prototype.
        </DialogDescription>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="48"
            onClick={onClose}
            className="h-10! w-auto! rounded-lg border-border px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
          >
            Cancel
          </Button>

          <Button
            type="button"
            variant="destructive"
            size="48"
            onClick={onConfirm}
            className="h-10! w-auto! rounded-lg bg-destructive px-5 text-base! font-medium! text-white hover:bg-destructive/90"
          >
            Delete data
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
