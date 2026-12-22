"use client";

import { LoaderCircle } from "lucide-react";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import type { MemberRecord } from "@/features/members/api/members-api";
import { getMemberName } from "@/features/members/lib/member-display";

interface MemberRevokeSessionsDialogProps {
  member: MemberRecord;
  isPending: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

export function MemberRevokeSessionsDialog({
  member,
  isPending,
  errorMessage,
  onClose,
  onConfirm,
}: MemberRevokeSessionsDialogProps) {
  const [reason, setReason] = useState("");
  const reasonId = useId();
  const reasonHintId = useId();
  const name = getMemberName(member);

  function handleOpenChange(open: boolean) {
    if (!open && !isPending) {
      onClose();
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md">
        <DialogTitle className="text-heading-24">Revoke sessions?</DialogTitle>

        <DialogDescription className="mt-1.5">
          {name} will be signed out of this organization on every device and
          must sign in again.
        </DialogDescription>

        {errorMessage ? (
          <p
            role="alert"
            className="body-sm-medium mt-4 rounded-lg bg-destructive/10 px-3.5 py-3 text-destructive"
          >
            {errorMessage}
          </p>
        ) : null}

        <Field className="mt-5">
          <FieldLabel htmlFor={reasonId}>Reason (optional)</FieldLabel>
          <textarea
            id={reasonId}
            rows={3}
            value={reason}
            maxLength={500}
            disabled={isPending}
            aria-describedby={reasonHintId}
            placeholder="Add context for the audit log"
            onChange={(event) => setReason(event.target.value)}
            className="form-control body-md-regular h-auto! min-h-24 resize-y py-3"
          />
          <div
            id={reasonHintId}
            className="flex items-center justify-between gap-3"
          >
            <p className="body-xs-regular text-muted-foreground">
              Recorded in the audit log.
            </p>
            <p className="body-xs-regular shrink-0 tabular-nums text-muted-foreground">
              {reason.length}/500
            </p>
          </div>
        </Field>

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
            onClick={() => onConfirm(reason)}
            className="h-10! w-auto! rounded-lg bg-destructive px-5 text-base! font-medium! text-white hover:bg-destructive/90 disabled:opacity-60"
          >
            {isPending ? (
              <>
                <LoaderCircle aria-hidden="true" className="animate-spin" />
                Revoking…
              </>
            ) : (
              "Revoke sessions"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
