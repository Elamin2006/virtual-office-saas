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

interface ChangeDriveFolderDialogProps {
  initialFolderPath: string;
  onClose: () => void;
  onSaved: (folderPath: string) => void;
}

export function ChangeDriveFolderDialog({
  initialFolderPath,
  onClose,
  onSaved,
}: ChangeDriveFolderDialogProps) {
  const form = useForm<ChangeDriveFolderFormValues>({
    resolver: zodResolver(changeDriveFolderSchema),
    defaultValues: { folderPath: initialFolderPath },
  });

  const folderPathId = useId();

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  function onSubmit(values: ChangeDriveFolderFormValues) {
    const normalizedPath = values.folderPath
      .split("/")
      .map((segment) => segment.trim())
      .join(" / ");

    // Frontend demonstration only. No API request is performed and nothing is saved.
    console.info("Drive folder validated (demo only).", {
      folderPath: normalizedPath,
    });

    onSaved(normalizedPath);
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-xl">
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle>Change Drive folder</DialogTitle>

          <DialogDescription className="mt-1.5">
            Choose the organization folder where finished recordings upload.
            Files already in Drive stay in their current folder. Demo only — no
            Drive folder is changed.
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
              type="submit"
              size="48"
              disabled={form.formState.isSubmitting}
              className="h-10! w-auto! rounded-lg px-5 text-base! font-medium!"
            >
              Save folder
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
