"use client";

import { MessagesSquare } from "lucide-react";
import { useEffect, useRef } from "react";

import { MessagesAvatar } from "@/features/messages/components/messages-avatar";
import {
  getConversationTitle,
  type MessageConversation,
  type MessageItem,
} from "@/features/messages/data/messages-mock";
import { cn } from "@/lib/utils";

interface MessagesMessageListProps {
  conversation: MessageConversation;
}

export function MessagesMessageList({
  conversation,
}: MessagesMessageListProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const messageCount = conversation.messages.length;
  const title = getConversationTitle(conversation);

  useEffect(() => {
    const container = scrollContainerRef.current;

    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [conversation.id, messageCount]);

  if (messageCount === 0) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 px-6 py-10 text-center">
        <MessagesSquare
          aria-hidden="true"
          className="size-8 text-muted-foreground"
        />

        <p className="body-md-medium font-semibold text-foreground">
          No messages yet
        </p>

        <p className="body-sm-regular max-w-sm text-muted-foreground">
          Start the conversation. Messages in this demo stay in this browser tab
          and are not sent.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={scrollContainerRef}
      role="region"
      aria-label={`Messages in ${title}`}
      tabIndex={0}
      className={cn(
        "min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-5",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--action-primary-default)",
      )}
    >
      <ol className="flex flex-col gap-6">
        {conversation.messages.map((message) => (
          <li key={message.id}>
            <MessageBubble message={message} />
          </li>
        ))}
      </ol>
    </div>
  );
}

interface MessageBubbleProps {
  message: MessageItem;
}

function MessageBubble({ message }: MessageBubbleProps) {
  if (message.isOwn) {
    return (
      <div className="flex justify-end">
        <p className="body-md-regular max-w-136 rounded-2xl bg-blue-600 px-4 py-2 text-white wrap-break-word">
          <span className="sr-only">You: </span>
          {message.body}
        </p>
      </div>
    );
  }

  return (
    <article className="flex items-start gap-3">
      <MessagesAvatar
        initials={message.author.initials}
        className={message.author.avatarClassName}
      />

      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <time
            dateTime={message.time}
            className="body-sm-regular text-muted-foreground"
          >
            {message.time}
          </time>

          <span className="body-sm-medium font-semibold text-foreground">
            {message.author.name}
          </span>
        </p>

        <p className="body-md-regular mt-1.5 w-fit max-w-136 rounded-2xl border border-border bg-muted/50 px-4 py-2 text-foreground wrap-break-word">
          {message.body}
        </p>
      </div>
    </article>
  );
}
