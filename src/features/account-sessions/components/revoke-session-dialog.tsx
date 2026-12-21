"use client";

import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  getSessionDevice,
  getSessionDeviceLabel,
} from "@/features/account-sessions/utils/session-device";
import type { AuthSession } from "@/features/auth/types/auth";

interface RevokeSessionDialogProps {
  session: AuthSession;
  isPending: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function RevokeSessionDialog({
  session,
  isPending,
  errorMessage,
  onClose,
  onConfirm,
}: RevokeSessionDialogProps) {
  const deviceLabel = getSessionDeviceLabel(getSessionDevice(session));

  function handleOpenChange(open: boolean) {
    if (!open && !isPending) {
      onClose();
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md">
        <DialogTitle>Revoke session?</DialogTitle>

        <DialogDescription className="mt-1.5">
          {deviceLabel} will be signed out and will need to sign in again. Your
          current session on this device stays active.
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
                Revoking…
              </>
            ) : (
              "Revoke session"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
