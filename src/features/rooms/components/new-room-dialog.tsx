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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  ROOM_PRIVACY_OPTIONS,
  type RoomDraft,
} from "@/features/rooms/data/rooms-mock";
import {
  newRoomSchema,
  type NewRoomFormValues,
} from "@/features/rooms/schemas/new-room.schema";
import { cn } from "@/lib/utils";

interface NewRoomDialogProps {
  onClose: () => void;
  onCreated: (values: RoomDraft) => void;
}

export function NewRoomDialog({ onClose, onCreated }: NewRoomDialogProps) {
  const form = useForm<NewRoomFormValues>({
    resolver: zodResolver(newRoomSchema),
    defaultValues: {
      // Demo draft matches the supplied design so the dialog is easy to preview.
      name: "Studio B",
      privacy: "",
    },
  });

  const nameId = useId();
  const privacyId = useId();

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  function onSubmit(values: NewRoomFormValues) {
    const privacy = ROOM_PRIVACY_OPTIONS.find(
      (option) => option.value === values.privacy,
    )?.value;

    if (!privacy) {
      return;
    }

    // Frontend demonstration only. No API request is performed.
    onCreated({ name: values.name, privacy });
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="px-6 py-10 sm:px-6 sm:py-14">
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle>New room</DialogTitle>

          <DialogDescription className="mt-1.5">
            Draw it on the map after creating.
          </DialogDescription>

          <Controller
            control={form.control}
            name="name"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="mt-6">
                <FieldLabel htmlFor={nameId}>Room name</FieldLabel>

                <Input
                  {...field}
                  id={nameId}
                  type="text"
                  autoComplete="off"
                  placeholder="Studio B"
                  aria-invalid={fieldState.invalid}
                  className="h-12 rounded-lg border-input px-3.5"
                />

                <FieldError>{fieldState.error?.message}</FieldError>
              </Field>
            )}
          />

          <Controller
            control={form.control}
            name="privacy"
            render={({ field, fieldState }) => {
              const selected = ROOM_PRIVACY_OPTIONS.find(
                (option) => option.value === field.value,
              );

              return (
                <Field data-invalid={fieldState.invalid} className="mt-6">
                  <FieldLabel htmlFor={privacyId} className="sr-only">
                    Privacy
                  </FieldLabel>

                  <Select
                    name={field.name}
                    value={field.value === "" ? null : field.value}
                    onValueChange={(value) =>
                      field.onChange(typeof value === "string" ? value : "")
                    }
                  >
                    <SelectTrigger
                      id={privacyId}
                      ref={field.ref}
                      onBlur={field.onBlur}
                      aria-invalid={fieldState.invalid}
                      className={cn(
                        "h-10 w-full rounded-lg border-input",
                        !selected && "text-muted-foreground",
                      )}
                    >
                      <span>{selected?.label ?? "Privacy"}</span>
                    </SelectTrigger>

                    <SelectContent>
                      {ROOM_PRIVACY_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FieldError>{fieldState.error?.message}</FieldError>
                </Field>
              );
            }}
          />

          <div className="mt-6 flex flex-wrap items-center justify-end gap-6">
            <Button
              type="button"
              variant="outline"
              size="48"
              onClick={onClose}
              className="h-10! w-auto! rounded-lg border border-slate-300 bg-card px-5! text-base! font-medium! text-foreground! disabled:text-muted-foreground!"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              size="48"
              disabled={form.formState.isSubmitting}
              className="h-10! w-auto! rounded-lg px-5! text-base! font-medium!"
            >
              Create room
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
