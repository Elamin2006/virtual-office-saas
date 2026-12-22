"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";

import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import {
  dashboardQueryKeys,
  useOrganizationConversations,
} from "@/features/dashboard/hooks/use-dashboard-queries";
import type { Conversation } from "@/features/messages/api/messages-api";
import { MessagesChatPanel } from "@/features/messages/components/messages-chat-panel";
import { MessagesPageHeader } from "@/features/messages/components/messages-page-header";
import { MessagesSidebar } from "@/features/messages/components/messages-sidebar";
import { MessagesSkeleton } from "@/features/messages/components/messages-skeleton";
import {
  useConversationMessages,
  useSendConversationMessage,
} from "@/features/messages/hooks/use-messages";
import {
  getMessagesErrorMessage,
  mapConversationToView,
  mapMessageToView,
} from "@/features/messages/lib/messages-view";
import { isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

type MobilePane = "list" | "chat";

interface LiveMessagesPageProps {
  organizationId: string;
  activeMembershipId: string | null;
  timeZone: string | null;
}

export function LiveMessagesPage({
  organizationId,
  activeMembershipId,
  timeZone,
}: LiveMessagesPageProps) {
  const queryClient = useQueryClient();
  const conversationsQuery = useOrganizationConversations(organizationId);
  const sendMutation = useSendConversationMessage(organizationId);

  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);
  const [mobilePane, setMobilePane] = useState<MobilePane>("list");
  const [statusMessage, setStatusMessage] = useState("");

  const conversations = useMemo(
    () => conversationsQuery.data ?? [],
    [conversationsQuery.data],
  );
  const effectiveConversationId =
    selectedConversationId &&
    conversations.some(
      (conversation) => conversation.id === selectedConversationId,
    )
      ? selectedConversationId
      : (conversations[0]?.id ?? null);

  const messagesQuery = useConversationMessages(
    organizationId,
    effectiveConversationId,
    Boolean(effectiveConversationId),
  );

  const messagesUpdatedAt = messagesQuery.dataUpdatedAt;

  useEffect(() => {
    if (!effectiveConversationId || !messagesQuery.isSuccess) {
      return;
    }

    queryClient.setQueryData<Conversation[]>(
      dashboardQueryKeys.conversations(organizationId),
      (current) => {
        if (!current) {
          return current;
        }

        let changed = false;

        const next = current.map((conversation) => {
          if (
            conversation.id === effectiveConversationId &&
            conversation.unread_count > 0
          ) {
            changed = true;
            return { ...conversation, unread_count: 0 };
          }

          return conversation;
        });

        return changed ? next : current;
      },
    );
  }, [
    effectiveConversationId,
    messagesQuery.isSuccess,
    messagesUpdatedAt,
    organizationId,
    queryClient,
  ]);

  const viewConversations = useMemo(
    () => conversations.map((conversation) => mapConversationToView(conversation)),
    [conversations],
  );

  const activeConversation = useMemo(() => {
    const active = conversations.find(
      (conversation) => conversation.id === effectiveConversationId,
    );

    if (!active) {
      return null;
    }

    const messages = (messagesQuery.data ?? []).map((message) =>
      mapMessageToView(message, activeMembershipId, timeZone),
    );

    return mapConversationToView(active, messages);
  }, [
    activeMembershipId,
    conversations,
    effectiveConversationId,
    messagesQuery.data,
    timeZone,
  ]);

  function handleSelectConversation(conversationId: string) {
    setSelectedConversationId(conversationId);
    setMobilePane("chat");
    setStatusMessage("");
    sendMutation.reset();
  }

  async function handleSendMessage(body: string) {
    if (!effectiveConversationId) {
      return;
    }

    try {
      await sendMutation.mutateAsync({
        conversationId: effectiveConversationId,
        body,
      });
      setStatusMessage("Message sent.");
    } catch (error) {
      setStatusMessage(
        getMessagesErrorMessage(error, "Message could not be sent."),
      );
      throw error;
    }
  }

  if (conversationsQuery.isPending) {
    return <MessagesSkeleton />;
  }

  if (conversationsQuery.isError) {
    const error = conversationsQuery.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <MessagesPageHeader />

        <DashboardErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Could not load conversations"
          }
          message={getMessagesErrorMessage(
            error,
            "Check your connection and try again.",
          )}
          onRetry={() => void conversationsQuery.refetch()}
          isRetrying={conversationsQuery.isFetching}
        />
      </div>
    );
  }

  const messagesErrorMessage = messagesQuery.isError
    ? getMessagesErrorMessage(messagesQuery.error, "Refresh to try again.")
    : null;
  const isSendErrorForActiveConversation =
    sendMutation.isError &&
    sendMutation.variables?.conversationId === effectiveConversationId;
  const sendErrorMessage = isSendErrorForActiveConversation
    ? getMessagesErrorMessage(
        sendMutation.error,
        "Message could not be sent. Try again.",
      )
    : null;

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
              conversations={viewConversations}
              activeConversationId={activeConversation.id}
              onSelectConversation={handleSelectConversation}
              className={cn(mobilePane === "chat" && "hidden lg:flex")}
            />

            <MessagesChatPanel
              conversation={activeConversation}
              mode="live"
              onSendMessage={handleSendMessage}
              onBack={() => setMobilePane("list")}
              isMessagesLoading={messagesQuery.isPending}
              messagesErrorMessage={messagesErrorMessage}
              onRetryMessages={() => void messagesQuery.refetch()}
              isRefreshingMessages={messagesQuery.isFetching}
              isSending={sendMutation.isPending}
              sendErrorMessage={sendErrorMessage}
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
