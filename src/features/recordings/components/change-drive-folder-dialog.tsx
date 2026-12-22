"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  changeDriveFolderSchema,
  type ChangeDriveFolderFormValues,
} from "@/features/recordings/schemas/change-drive-folder.schema";

const DEFAULT_DESCRIPTION =
  "Choose the organization folder where finished recordings upload. Files already in Drive stay in their current folder. Demo only — no Drive folder is changed.";

interface ChangeDriveFolderDialogProps {
  initialFolderPath: string;
  description?: string;
  errorMessage?: string | null;
  isPending?: boolean;
  onClose: () => void;
  onSaved: (folderPath: string) => void | Promise<void>;
}

export function ChangeDriveFolderDialog({
  initialFolderPath,
  description = DEFAULT_DESCRIPTION,
  errorMessage = null,
  isPending = false,
  onClose,
  onSaved,
}: ChangeDriveFolderDialogProps) {
  const form = useForm<ChangeDriveFolderFormValues>({
    resolver: zodResolver(changeDriveFolderSchema),
    defaultValues: { folderPath: initialFolderPath },
  });

  const folderPathId = useId();
  const isBusy = form.formState.isSubmitting || isPending;

  function handleOpenChange(open: boolean) {
    if (!open && !isBusy) {
      onClose();
    }
  }

  async function onSubmit(values: ChangeDriveFolderFormValues) {
    const normalizedPath = values.folderPath
      .split("/")
      .map((segment) => segment.trim())
      .join(" / ");

    await onSaved(normalizedPath);
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-xl">
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle>Change Drive folder</DialogTitle>

          <DialogDescription className="mt-1.5">
            {description}
          </DialogDescription>

          <Controller
            control={form.control}
            name="folderPath"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="mt-6">
                <FieldLabel htmlFor={folderPathId}>
                  Destination folder
                </FieldLabel>

                <Input
                  {...field}
                  id={folderPathId}
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="Cirvo Recordings / Organization / 2026 / 12"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={`${folderPathId}-hint`}
                  className="h-11 rounded-lg border-input px-3.5"
                />

                <FieldError>{fieldState.error?.message}</FieldError>

                <p
                  id={`${folderPathId}-hint`}
                  className="body-xs-regular text-muted-foreground"
                >
                  Separate folder levels with &ldquo;/&rdquo;.
                </p>
              </Field>
            )}
          />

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
              disabled={isBusy}
              className="h-10! w-auto! rounded-lg border-border px-5 text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              size="48"
              disabled={isBusy}
              aria-busy={isBusy}
              className="h-10! w-auto! rounded-lg px-5 text-base! font-medium!"
            >
              {isBusy ? "Saving…" : "Save folder"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
