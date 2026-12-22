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
import type {
  MemberRecord,
  MemberUpdatableStatus,
} from "@/features/members/api/members-api";
import { getMemberName } from "@/features/members/lib/member-display";
import { cn } from "@/lib/utils";

interface StatusActionCopy {
  title: string;
  description: (name: string) => string;
  confirmLabel: string;
  pendingLabel: string;
  destructive: boolean;
}

const STATUS_ACTION_COPY: Record<MemberUpdatableStatus, StatusActionCopy> = {
  active: {
    title: "Activate member?",
    description: (name) =>
      `${name} will be able to access the organization again.`,
    confirmLabel: "Activate member",
    pendingLabel: "Activating…",
    destructive: false,
  },
  suspended: {
    title: "Suspend member?",
    description: (name) =>
      `${name} will be suspended and won't be able to access the organization until they are reactivated.`,
    confirmLabel: "Suspend member",
    pendingLabel: "Suspending…",
    destructive: true,
  },
  deactivated: {
    title: "Deactivate member?",
    description: (name) =>
      `${name} will be deactivated and removed from the organization. Historical attendance records stay attributable to them.`,
    confirmLabel: "Deactivate member",
    pendingLabel: "Deactivating…",
    destructive: true,
  },
};

interface MemberStatusDialogProps {
  member: MemberRecord;
  nextStatus: MemberUpdatableStatus;
  isPending: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

export function MemberStatusDialog({
  member,
  nextStatus,
  isPending,
  errorMessage,
  onClose,
  onConfirm,
}: MemberStatusDialogProps) {
  const [reason, setReason] = useState("");
  const reasonId = useId();
  const reasonHintId = useId();
  const copy = STATUS_ACTION_COPY[nextStatus];
  const name = getMemberName(member);

  function handleOpenChange(open: boolean) {
    if (!open && !isPending) {
      onClose();
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md">
        <DialogTitle className="text-heading-24">{copy.title}</DialogTitle>

        <DialogDescription className="mt-1.5">
          {nextStatus === "active" && member.status === "invited"
            ? `Mark ${name} as active without waiting for the invitation to be accepted?`
            : copy.description(name)}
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
            variant={copy.destructive ? "destructive" : "primary"}
            size="48"
            disabled={isPending}
            aria-busy={isPending}
            onClick={() => onConfirm(reason)}
            className={cn(
              "h-10! w-auto! rounded-lg px-5 text-base! font-medium! disabled:opacity-60",
              copy.destructive &&
                "bg-destructive text-white hover:bg-destructive/90",
            )}
          >
            {isPending ? (
              <>
                <LoaderCircle aria-hidden="true" className="animate-spin" />
                {copy.pendingLabel}
              </>
            ) : (
              copy.confirmLabel
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
