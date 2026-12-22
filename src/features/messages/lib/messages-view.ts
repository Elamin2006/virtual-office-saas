import type {
  ChatMessage,
  ChatPerson,
  Conversation,
} from "@/features/messages/api/messages-api";
import type {
  MessageAuthor,
  MessageConversation,
  MessageItem,
} from "@/features/messages/data/messages-mock";
import {
  formatClockTime,
  parseDateValue,
} from "@/features/dashboard/lib/dashboard-formatters";
import { isApiError } from "@/lib/api/errors";

export interface MessagesViewItem extends MessageItem {
  dateTime?: string;
}

export type MessagesViewConversation = MessageConversation & {
  unreadCount: number;
};

const AVATAR_CLASSES = [
  "bg-violet-600",
  "bg-blue-500",
  "bg-amber-500",
  "bg-emerald-600",
  "bg-sky-600",
  "bg-teal-600",
  "bg-rose-500",
] as const;

export function getInitials(name: string): string {
  const nameParts = name.trim().split(/\s+/).filter(Boolean);

  if (nameParts.length === 0) {
    return "CM";
  }

  if (nameParts.length === 1) {
    return nameParts[0].slice(0, 2).toUpperCase();
  }

  const firstInitial = nameParts[0].charAt(0);
  const lastInitial = nameParts[nameParts.length - 1].charAt(0);

  return `${firstInitial}${lastInitial}`.toUpperCase();
}

function getAvatarClassName(seed: string): string {
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash + seed.charCodeAt(index)) % AVATAR_CLASSES.length;
  }

  return AVATAR_CLASSES[hash];
}

function mapPersonToAuthor(
  person: ChatPerson | null,
  fallbackSeed: string,
): MessageAuthor {
  const name = person?.name?.trim() || "Member";
  const id = person?.id || fallbackSeed;

  return {
    id,
    name,
    initials: getInitials(name),
    avatarClassName: getAvatarClassName(id),
  };
}

function formatConversationKind(kind: Conversation["kind"]): string {
  switch (kind) {
    case "general":
      return "general";
    case "mentors":
      return "Mentors";
    case "team":
      return "Team";
    case "room":
      return "Room";
    default:
      return "Conversation";
  }
}

export function getConversationDisplayName(
  conversation: Conversation,
): string {
  if (conversation.kind === "direct") {
    return (
      conversation.other?.name?.trim() ||
      conversation.name.trim() ||
      "Direct message"
    );
  }

  return conversation.name.trim() || formatConversationKind(conversation.kind);
}

export function mapConversationToView(
  conversation: Conversation,
  messages: readonly MessageItem[] = [],
): MessagesViewConversation {
  if (conversation.kind === "direct") {
    const participant = mapPersonToAuthor(
      conversation.other,
      conversation.id,
    );

    return {
      id: conversation.id,
      kind: "direct",
      name: getConversationDisplayName(conversation),
      participant,
      unreadCount: conversation.unread_count,
      messages,
    };
  }

  return {
    id: conversation.id,
    kind: "channel",
    name: getConversationDisplayName(conversation),
    unreadCount: conversation.unread_count,
    messages,
  };
}

export function mapMessageToView(
  message: ChatMessage,
  ownMembershipId: string | null,
  timeZone?: string | null,
): MessagesViewItem {
  const createdAt = parseDateValue(message.created_at);
  const formattedTime = createdAt
    ? formatClockTime(createdAt, timeZone)
    : "—";
  const author = mapPersonToAuthor(message.sender, message.id);
  const isOwn = Boolean(
    ownMembershipId &&
      message.sender?.id &&
      message.sender.id === ownMembershipId,
  );

  return {
    id: message.id,
    author,
    time: formattedTime,
    dateTime: message.created_at ?? undefined,
    body: message.body,
    isOwn,
  };
}

export function getMessagesErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to load messages.";
    }

    if (error.status === 403) {
      return "You do not have permission to access this conversation.";
    }

    if (error.status === 404) {
      return "This conversation could not be found or is no longer available.";
    }

    if (error.status === 422) {
      const bodyError = error.errors.body?.[0];

      if (bodyError) {
        return bodyError;
      }

      return "The message could not be sent. Check its content and try again.";
    }

    if (error.status === 429) {
      return "You are sending messages too quickly. Wait a moment and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return fallback;
}
