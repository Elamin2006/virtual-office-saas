"use client";

import { MessagesAvatar } from "@/features/messages/components/messages-avatar";
import type {
  DirectConversation,
  MessageConversation,
} from "@/features/messages/data/messages-mock";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const ACTIVE_ITEM_CLASSES =
  "bg-[var(--form-focus-shadow)] text-foreground dark:bg-violet-500/20 dark:text-violet-100";

const INACTIVE_CHANNEL_CLASSES =
  "text-muted-foreground hover:bg-muted hover:text-foreground";

const INACTIVE_DIRECT_CLASSES = "text-foreground hover:bg-muted";

type SidebarConversation = MessageConversation & {
  unreadCount?: number;
};

type SidebarDirectConversation = DirectConversation & {
  unreadCount?: number;
};

interface MessagesSidebarProps {
  conversations: readonly SidebarConversation[];
  activeConversationId: string;
  onSelectConversation: (conversationId: string) => void;
  className?: string;
}

function formatUnreadCount(count: number | undefined): string | null {
  if (typeof count !== "number" || !Number.isFinite(count) || count <= 0) {
    return null;
  }

  return count > 99 ? "99+" : String(Math.floor(count));
}

export function MessagesSidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  className,
}: MessagesSidebarProps) {
  const channels = conversations.filter(
    (conversation) => conversation.kind === "channel",
  );

  const directMessages = conversations.filter(
    (conversation): conversation is SidebarDirectConversation =>
      conversation.kind === "direct",
  );

  return (
    <nav
      aria-label="Channels and direct messages"
      className={cn(
        "flex w-full flex-1 shrink-0 flex-col overflow-y-auto border-b border-border bg-card px-2 py-4 lg:w-[248px] lg:flex-none lg:border-e lg:border-b-0",
        className,
      )}
    >
      <section aria-labelledby="messages-channels-heading">
        <h2
          id="messages-channels-heading"
          className="body-xs-medium px-2.5 pb-1.5 font-semibold text-muted-foreground"
        >
          Channels
        </h2>

        {channels.length > 0 ? (
          <ul className="flex flex-col gap-1">
            {channels.map((channel) => {
              const isActive = channel.id === activeConversationId;
              const unreadLabel = formatUnreadCount(channel.unreadCount);

              return (
                <li key={channel.id}>
                  <button
                    type="button"
                    onClick={() => onSelectConversation(channel.id)}
                    aria-label={
                      unreadLabel
                        ? `${channel.name} channel, ${unreadLabel} unread`
                        : `${channel.name} channel`
                    }
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "body-sm-medium flex min-h-9 w-full items-center gap-2 rounded-lg px-2.5 text-left transition-colors",
                      FOCUS_RING_CLASSES,
                      isActive ? ACTIVE_ITEM_CLASSES : INACTIVE_CHANNEL_CLASSES,
                    )}
                  >
                    <span className="min-w-0 flex-1 truncate">
                      {channel.name}#
                    </span>

                    {unreadLabel ? (
                      <span
                        aria-hidden="true"
                        className="body-xs-medium inline-flex min-w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 px-1.5 py-0.5 text-white"
                      >
                        {unreadLabel}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="body-xs-regular px-2.5 py-1 text-muted-foreground">
            No channels yet.
          </p>
        )}
      </section>

      <section aria-labelledby="messages-direct-heading" className="mt-6">
        <h2
          id="messages-direct-heading"
          className="body-xs-medium px-2.5 pb-1.5 font-semibold text-muted-foreground"
        >
          Direct messages
        </h2>

        {directMessages.length > 0 ? (
          <ul className="flex flex-col gap-1">
            {directMessages.map((conversation) => {
              const isActive = conversation.id === activeConversationId;
              const unreadLabel = formatUnreadCount(conversation.unreadCount);

              return (
                <li key={conversation.id}>
                  <button
                    type="button"
                    onClick={() => onSelectConversation(conversation.id)}
                    aria-label={
                      unreadLabel
                        ? `Direct message with ${conversation.name}, ${unreadLabel} unread`
                        : `Direct message with ${conversation.name}`
                    }
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "body-sm-medium flex min-h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-left transition-colors",
                      FOCUS_RING_CLASSES,
                      isActive ? ACTIVE_ITEM_CLASSES : INACTIVE_DIRECT_CLASSES,
                    )}
                  >
                    <MessagesAvatar
                      initials={conversation.participant.initials}
                      className={conversation.participant.avatarClassName}
                      size="sm"
                    />

                    <span className="min-w-0 flex-1 truncate">
                      {conversation.name}
                    </span>

                    {unreadLabel ? (
                      <span
                        aria-hidden="true"
                        className="body-xs-medium inline-flex min-w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 px-1.5 py-0.5 text-white"
                      >
                        {unreadLabel}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="body-xs-regular px-2.5 py-1 text-muted-foreground">
            No direct messages yet.
          </p>
        )}
      </section>
    </nav>
  );
}
