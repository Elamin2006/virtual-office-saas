import { apiRequest } from "@/lib/api/client";

export const CONVERSATION_KINDS = [
  "general",
  "mentors",
  "team",
  "room",
  "direct",
] as const;

export type ConversationKind = (typeof CONVERSATION_KINDS)[number];

export interface ChatAvatar {
  color: string | null;
  face: string | null;
  skin: string | null;
  hair: string | null;
  hair_color: string | null;
}

export interface ChatPerson {
  id: string;
  name: string;
  role: string | null;
  avatar: ChatAvatar | null;
}

export interface ChatMessage {
  id: string;
  body: string;
  sender: ChatPerson | null;
  created_at: string | null;
}

export interface ConversationLastMessage {
  id: string;
  body: string;
  sender: ChatPerson | null;
  created_at: string | null;
}

export interface Conversation {
  id: string;
  kind: ConversationKind;
  name: string;
  team_id: string | null;
  room_id: string | null;
  other: ChatPerson | null;
  last_message: ConversationLastMessage | null;
  unread_count: number;
  last_message_at: string | null;
}

export interface ConversationMessagesQuery {
  after?: number;
  before?: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value : null;
}

function readText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function readId(value: unknown): string | null {
  if (typeof value === "string" && value.trim().length > 0) {
    return value;
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return null;
}

function normalizeAvatar(value: unknown): ChatAvatar | null {
  if (!isRecord(value)) {
    return null;
  }

  return {
    color: readString(value.color),
    face: readString(value.face),
    skin: readString(value.skin),
    hair: readString(value.hair),
    hair_color: readString(value.hair_color),
  };
}

function normalizePerson(value: unknown): ChatPerson | null {
  if (!isRecord(value)) {
    return null;
  }

  const id = readId(value.id) ?? "";
  const name = readString(value.name) ?? "";

  if (id.length === 0 && name.length === 0) {
    return null;
  }

  return {
    id,
    name,
    role: readString(value.role),
    avatar: normalizeAvatar(value.avatar),
  };
}

function normalizeConversationKind(value: unknown): ConversationKind {
  if (
    typeof value === "string" &&
    (CONVERSATION_KINDS as readonly string[]).includes(value)
  ) {
    return value as ConversationKind;
  }

  // Unrecognized kinds are displayed as channels rather than dropped.
  return "general";
}

function normalizeMessage(value: unknown, index: number): ChatMessage {
  if (typeof value === "string") {
    // The collection documents `data: string[]` for this endpoint even though
    // the POST response returns message objects. Render string entries without
    // inventing sender or timestamp metadata.
    return {
      id: `legacy-message-${index}`,
      body: value,
      sender: null,
      created_at: null,
    };
  }

  if (!isRecord(value)) {
    return {
      id: `message-${index}`,
      body: "",
      sender: null,
      created_at: null,
    };
  }

  return {
    id: readId(value.id) ?? `message-${index}`,
    body: readText(value.body),
    sender: normalizePerson(value.sender),
    created_at: readString(value.created_at),
  };
}

function normalizeLastMessage(value: unknown): ConversationLastMessage | null {
  if (!isRecord(value)) {
    return null;
  }

  const id = readId(value.id);

  if (!id && typeof value.body !== "string") {
    return null;
  }

  return {
    id: id ?? "last-message",
    body: readText(value.body),
    sender: normalizePerson(value.sender),
    created_at: readString(value.created_at),
  };
}

function normalizeConversation(value: unknown): Conversation | null {
  if (!isRecord(value)) {
    return null;
  }

  const id = readId(value.id);

  if (!id) {
    return null;
  }

  const rawUnread = value.unread_count;
  const unread =
    typeof rawUnread === "number" && Number.isFinite(rawUnread)
      ? Math.max(0, Math.floor(rawUnread))
      : 0;

  return {
    id,
    kind: normalizeConversationKind(value.kind),
    name: readText(value.name),
    team_id: readId(value.team_id),
    room_id: readId(value.room_id),
    other: normalizePerson(value.other),
    last_message: normalizeLastMessage(value.last_message),
    unread_count: unread,
    last_message_at: readString(value.last_message_at),
  };
}

function buildQueryString(
  params: Readonly<Record<string, string | undefined>>,
): string {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string" && value.length > 0) {
      searchParams.set(key, value);
    }
  }

  const queryString = searchParams.toString();

  return queryString.length > 0 ? `?${queryString}` : "";
}

function getOrganizationBasePath(organizationId: string): string {
  return `/orgs/${encodeURIComponent(organizationId)}`;
}

function getConversationBasePath(
  organizationId: string,
  conversationId: string,
): string {
  return `${getOrganizationBasePath(
    organizationId,
  )}/conversations/${encodeURIComponent(conversationId)}`;
}

function toPositiveInteger(value: number | undefined): string | undefined {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    return undefined;
  }

  return String(Math.floor(value));
}

export async function getConversations(
  organizationId: string,
): Promise<Conversation[]> {
  const response = await apiRequest<{ data?: unknown }>(
    `${getOrganizationBasePath(organizationId)}/conversations`,
  );

  if (!Array.isArray(response.data)) {
    return [];
  }

  return response.data
    .map(normalizeConversation)
    .filter((conversation): conversation is Conversation => conversation !== null);
}

export async function getConversationMessages(
  organizationId: string,
  conversationId: string,
  query: ConversationMessagesQuery = {},
): Promise<ChatMessage[]> {
  const queryString = buildQueryString({
    after: toPositiveInteger(query.after),
    before: toPositiveInteger(query.before),
  });

  const response = await apiRequest<{ data?: unknown }>(
    `${getConversationBasePath(
      organizationId,
      conversationId,
    )}/messages${queryString}`,
  );

  if (!Array.isArray(response.data)) {
    return [];
  }

  return response.data.map(normalizeMessage);
}

export async function sendConversationMessage(
  organizationId: string,
  conversationId: string,
  body: string,
): Promise<ChatMessage> {
  const response = await apiRequest<{ data?: unknown }>(
    `${getConversationBasePath(organizationId, conversationId)}/messages`,
    {
      method: "POST",
      body: { body: body.trim() },
    },
  );

  return normalizeMessage(response.data, 0);
}
