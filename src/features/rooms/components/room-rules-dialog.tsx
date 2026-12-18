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
import { Switch } from "@/components/ui/switch";
import {
  ROOM_RULE_FIELDS,
  type RoomRules,
} from "@/features/rooms/data/rooms-mock";
import {
  roomRulesSchema,
  type RoomRulesFormValues,
} from "@/features/rooms/schemas/room-rules.schema";

interface RoomRulesDialogProps {
  roomName: string;
  initialRules: RoomRules;
  onClose: () => void;
  onSave: (rules: RoomRulesFormValues) => void;
}

export function RoomRulesDialog({
  roomName,
  initialRules,
  onClose,
  onSave,
}: RoomRulesDialogProps) {
  const form = useForm<RoomRulesFormValues>({
    resolver: zodResolver(roomRulesSchema),
    defaultValues: initialRules,
  });

  const baseId = useId();

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose();
    }
  }

  function onSubmit(values: RoomRulesFormValues) {
    // Frontend demonstration only. No API request is performed.
    onSave(values);
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="p-6 sm:p-6">
        <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTitle>Lobby</DialogTitle>

          <DialogDescription className="mt-1.5">
            Who can enter and what they can use.
            <span className="sr-only"> Room: {roomName}.</span>
          </DialogDescription>

          <div className="mt-1.5">
            {ROOM_RULE_FIELDS.map((rule) => {
              const labelId = `${baseId}-${rule.name}-label`;
              const switchId = `${baseId}-${rule.name}`;

              return (
                <Controller
                  key={rule.name}
                  control={form.control}
                  name={rule.name}
                  render={({ field }) => (
                    <div className="flex items-center justify-between gap-4 border-b border-slate-300 py-6 dark:border-border">
                      <label
                        id={labelId}
                        htmlFor={switchId}
                        className="body-md-medium cursor-pointer text-foreground"
                      >
                        {rule.label}
                      </label>

                      <Switch
                        id={switchId}
                        name={field.name}
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        onBlur={field.onBlur}
                        aria-labelledby={labelId}
                      />
                    </div>
                  )}
                />
              );
            })}
          </div>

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
              Save rules
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
