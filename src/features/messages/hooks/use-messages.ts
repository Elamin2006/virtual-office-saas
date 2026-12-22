"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { dashboardQueryKeys } from "@/features/dashboard/hooks/use-dashboard-queries";
import {
  getConversationMessages,
  sendConversationMessage,
  type ChatMessage,
  type Conversation,
} from "@/features/messages/api/messages-api";

export const messagesQueryKeys = {
  messages: (organizationId: string | null, conversationId: string | null) =>
    [
      "organizations",
      organizationId ?? "none",
      "conversation-messages",
      conversationId ?? "none",
    ] as const,
};

function requireOrganizationId(organizationId: string | null): string {
  if (!organizationId) {
    throw new Error("Organization id is required.");
  }

  return organizationId;
}

function requireConversationId(conversationId: string | null): string {
  if (!conversationId) {
    throw new Error("Conversation id is required.");
  }

  return conversationId;
}

export function useConversationMessages(
  organizationId: string | null,
  conversationId: string | null,
  enabled = true,
) {
  return useQuery<ChatMessage[]>({
    queryKey: messagesQueryKeys.messages(organizationId, conversationId),
    queryFn: () =>
      getConversationMessages(
        requireOrganizationId(organizationId),
        requireConversationId(conversationId),
      ),
    enabled: Boolean(organizationId) && Boolean(conversationId) && enabled,
    retry: false,
    staleTime: 5_000,
    refetchOnWindowFocus: false,
  });
}

export interface SendConversationMessageVariables {
  conversationId: string;
  body: string;
}

export function useSendConversationMessage(organizationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation<ChatMessage, Error, SendConversationMessageVariables>({
    mutationFn: ({ conversationId, body }) =>
      sendConversationMessage(
        requireOrganizationId(organizationId),
        conversationId,
        body,
      ),
    onSuccess: (message, variables) => {
      if (!organizationId) {
        return;
      }

      queryClient.setQueryData<ChatMessage[]>(
        messagesQueryKeys.messages(organizationId, variables.conversationId),
        (current) => {
          if (!current) {
            return current;
          }

          return current.some((item) => item.id === message.id)
            ? current
            : [...current, message];
        },
      );

      queryClient.setQueryData<Conversation[]>(
        dashboardQueryKeys.conversations(organizationId),
        (current) =>
          current?.map((conversation) =>
            conversation.id === variables.conversationId
              ? {
                  ...conversation,
                  unread_count: 0,
                  last_message: {
                    id: message.id,
                    body: message.body,
                    sender: message.sender,
                    created_at: message.created_at,
                  },
                  last_message_at: message.created_at,
                }
              : conversation,
          ),
      );

      void queryClient.invalidateQueries({
        queryKey: dashboardQueryKeys.conversations(organizationId),
        exact: true,
      });
    },
  });
}
