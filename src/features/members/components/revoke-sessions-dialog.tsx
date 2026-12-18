"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { MemberRow } from "@/features/members/data/members-mock";

interface RevokeSessionsDialogProps {
  member: MemberRow;
  onClose: () => void;
  onConfirm: () => void;
}

export function RevokeSessionsDialog({
  member,
  onClose,
  onConfirm,
}: RevokeSessionsDialogProps) {
  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogTitle className="text-heading-24">Revoke sessions?</DialogTitle>

        <DialogDescription className="mt-1.5 max-w-md">
          {member.name} will be signed out of every device and must sign in
          again. Demo only — no sessions are revoked and no audit event is
          recorded.
        </DialogDescription>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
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
            Revoke sessions
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
