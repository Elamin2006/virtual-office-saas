"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  messageSchema,
  type MessageFormValues,
} from "@/features/messages/schemas/message.schema";

interface MessagesComposerProps {
  conversationTitle: string;
  onSendMessage: (body: string) => Promise<void> | void;
  isSending?: boolean;
  errorMessage?: string | null;
}

export function MessagesComposer({
  conversationTitle,
  onSendMessage,
  isSending = false,
  errorMessage = null,
}: MessagesComposerProps) {
  const inputId = useId();
  const errorId = useId();
  const sendErrorId = useId();

  const form = useForm<MessageFormValues>({
    resolver: zodResolver(messageSchema),
    defaultValues: {
      message: "",
    },
  });

  async function handleSubmit(values: MessageFormValues) {
    try {
      await onSendMessage(values.message.trim());
      form.reset({ message: "" });
    } catch {
      // The parent surfaces the API error message and keeps the draft intact.
    }
  }

  const isDisabled = isSending || form.formState.isSubmitting;
  const describedBy = [
    form.formState.errors.message ? errorId : null,
    errorMessage ? sendErrorId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(handleSubmit)}
      className="shrink-0 border-t border-border px-4 py-3.5 sm:px-5"
    >
      <div className="flex items-start gap-2.5">
        <Controller
          control={form.control}
          name="message"
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="min-w-0 flex-1 gap-1.5"
            >
              <label htmlFor={inputId} className="sr-only">
                Write a message in {conversationTitle}
              </label>

              <Input
                id={inputId}
                {...field}
                autoComplete="off"
                placeholder="Write a message"
                disabled={isDisabled}
                aria-invalid={fieldState.invalid}
                aria-describedby={describedBy || undefined}
                className="body-md-regular h-10 rounded-lg border-border bg-muted/50 px-4 text-foreground"
              />

              <FieldError id={errorId}>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />

        <Button
          type="submit"
          size="48"
          disabled={isDisabled}
          aria-busy={isDisabled}
          className="body-sm-medium h-10! w-auto! shrink-0 rounded-lg px-4 text-sm! font-medium!"
        >
          {isDisabled ? "Sending…" : "Send"}
        </Button>
      </div>

      {errorMessage ? (
        <p
          id={sendErrorId}
          role="alert"
          className="body-xs-regular mt-2 text-destructive"
        >
          {errorMessage}
        </p>
      ) : null}
    </form>
  );
}
