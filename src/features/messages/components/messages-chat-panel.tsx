"use client";

import { ArrowLeft, RefreshCw } from "lucide-react";

import { MessagesComposer } from "@/features/messages/components/messages-composer";
import { MessagesMessageList } from "@/features/messages/components/messages-message-list";
import {
  getConversationTitle,
  type MessageConversation,
} from "@/features/messages/data/messages-mock";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface MessagesChatPanelProps {
  conversation: MessageConversation;
  onSendMessage: (body: string) => Promise<void> | void;
  onBack: () => void;
  className?: string;
  mode?: "demo" | "live";
  isMessagesLoading?: boolean;
  messagesErrorMessage?: string | null;
  onRetryMessages?: () => void;
  isRefreshingMessages?: boolean;
  isSending?: boolean;
  sendErrorMessage?: string | null;
}

export function MessagesChatPanel({
  conversation,
  onSendMessage,
  onBack,
  className,
  mode = "demo",
  isMessagesLoading = false,
  messagesErrorMessage = null,
  onRetryMessages,
  isRefreshingMessages = false,
  isSending = false,
  sendErrorMessage = null,
}: MessagesChatPanelProps) {
  const title = getConversationTitle(conversation);

  return (
    <section
      aria-label={`${title} conversation`}
      className={cn("flex min-h-0 min-w-0 flex-1 flex-col", className)}
    >
      <header className="flex h-[52px] shrink-0 items-center gap-3 border-b border-border px-4 sm:px-5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to conversations"
          className={cn(
            "inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden",
            FOCUS_RING_CLASSES,
          )}
        >
          <ArrowLeft aria-hidden="true" className="size-4.5" />
        </button>

        <h2 className="body-md-medium min-w-0 flex-1 truncate font-semibold text-foreground">
          {title}
        </h2>

        {mode === "demo" ? (
          <span className="body-xs-regular hidden shrink-0 text-muted-foreground sm:inline">
            Demo only · messages are not sent
          </span>
        ) : onRetryMessages ? (
          <button
            type="button"
            onClick={onRetryMessages}
            disabled={isMessagesLoading || isRefreshingMessages}
            aria-label="Refresh messages"
            title="Refresh messages"
            className={cn(
              "inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-60",
              FOCUS_RING_CLASSES,
            )}
          >
            <RefreshCw
              aria-hidden="true"
              className={cn(
                "size-4",
                (isMessagesLoading || isRefreshingMessages) && "animate-spin",
              )}
            />
          </button>
        ) : null}
      </header>

      <MessagesMessageList
        conversation={conversation}
        mode={mode}
        isLoading={isMessagesLoading}
        errorMessage={messagesErrorMessage}
        onRetry={onRetryMessages}
        isRetrying={isRefreshingMessages}
      />

      <MessagesComposer
        key={conversation.id}
        conversationTitle={title}
        onSendMessage={onSendMessage}
        isSending={isSending}
        errorMessage={sendErrorMessage}
      />
    </section>
  );
}
