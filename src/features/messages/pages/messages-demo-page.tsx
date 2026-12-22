"use client";

import { useState } from "react";

import { MessagesChatPanel } from "@/features/messages/components/messages-chat-panel";
import { MessagesPageHeader } from "@/features/messages/components/messages-page-header";
import { MessagesSidebar } from "@/features/messages/components/messages-sidebar";
import {
  MESSAGES_DEMO_CONVERSATIONS,
  type MessageAuthor,
  type MessageConversation,
  type MessageItem,
} from "@/features/messages/data/messages-mock";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/stores/hooks";

type MobilePane = "list" | "chat";

const SELF_AVATAR_CLASSES = "bg-violet-600";

function createInitialConversations(): MessageConversation[] {
  return MESSAGES_DEMO_CONVERSATIONS.map((conversation) =>
    conversation.kind === "direct"
      ? { ...conversation, messages: [...conversation.messages] }
      : { ...conversation, messages: [...conversation.messages] },
  );
}

function appendMessage(
  conversation: MessageConversation,
  message: MessageItem,
): MessageConversation {
  return conversation.kind === "direct"
    ? { ...conversation, messages: [...conversation.messages, message] }
    : { ...conversation, messages: [...conversation.messages, message] };
}

export function MessagesDemoPage() {
  const [conversations, setConversations] = useState<MessageConversation[]>(
    createInitialConversations,
  );

  const [activeConversationId, setActiveConversationId] = useState<string>(
    () => MESSAGES_DEMO_CONVERSATIONS[0]?.id ?? "",
  );

  const [mobilePane, setMobilePane] = useState<MobilePane>("list");
  const [statusMessage, setStatusMessage] = useState("");

  const authUser = useAppSelector((state) => state.auth.user);

  const authorizationUser = useAppSelector(
    (state) => state.authorization.session?.user,
  );

  const signedInUser = authUser ?? authorizationUser ?? null;
  const senderName = signedInUser?.name?.trim() || "Cirvo member";

  const activeConversation =
    conversations.find(
      (conversation) => conversation.id === activeConversationId,
    ) ?? conversations[0];

  function handleSelectConversation(conversationId: string) {
    setActiveConversationId(conversationId);
    setMobilePane("chat");
  }

  function handleSendMessage(body: string) {
    if (!activeConversation) {
      return;
    }

    const author: MessageAuthor = {
      id: "current-user",
      name: senderName,
      initials: getInitials(senderName),
      avatarClassName: SELF_AVATAR_CLASSES,
    };

    const nextMessage: MessageItem = {
      id: `local-${Date.now()}`,
      author,
      time: formatMessageTime(new Date()),
      body,
      isOwn: true,
    };

    const targetConversationId = activeConversation.id;

    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === targetConversationId
          ? appendMessage(conversation, nextMessage)
          : conversation,
      ),
    );

    setStatusMessage(
      "Message added locally. Demo only — nothing was sent to other members.",
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <MessagesPageHeader />

      <p role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </p>

      <section
        aria-label="Messages"
        className="flex h-[calc(100dvh-20rem)] min-h-[540px] flex-col overflow-hidden rounded-2xl border border-border bg-card lg:h-[calc(100dvh-15.5rem)] lg:max-h-[780px] lg:flex-row"
      >
        {activeConversation ? (
          <>
            <MessagesSidebar
              conversations={conversations}
              activeConversationId={activeConversation.id}
              onSelectConversation={handleSelectConversation}
              className={cn(mobilePane === "chat" && "hidden lg:flex")}
            />

            <MessagesChatPanel
              conversation={activeConversation}
              onSendMessage={handleSendMessage}
              onBack={() => setMobilePane("list")}
              className={cn(mobilePane === "list" && "hidden lg:flex")}
            />
          </>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 px-6 py-10 text-center">
            <p className="body-md-medium font-semibold text-foreground">
              No conversations yet
            </p>

            <p className="body-sm-regular max-w-sm text-muted-foreground">
              Channels and direct messages will appear here when they are
              available.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function getInitials(name: string): string {
  const nameParts = name.trim().split(/\s+/).filter(Boolean);

  if (nameParts.length === 0) {
    return "CU";
  }

  if (nameParts.length === 1) {
    return nameParts[0].slice(0, 2).toUpperCase();
  }

  const firstInitial = nameParts[0].charAt(0);
  const lastInitial = nameParts[nameParts.length - 1].charAt(0);

  return `${firstInitial}${lastInitial}`.toUpperCase();
}

function formatMessageTime(date: Date): string {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${hours}:${minutes}`;
}
