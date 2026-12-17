
export interface MessageAuthor {
  id: string;
  name: string;
  initials: string;
  avatarClassName: string;
}

export interface MessageItem {
  id: string;
  author: MessageAuthor;
  time: string;
  body: string;
  isOwn?: boolean;
}

interface BaseConversation {
  id: string;
  name: string;
  messages: readonly MessageItem[];
}

export interface ChannelConversation extends BaseConversation {
  kind: "channel";
}

export interface DirectConversation extends BaseConversation {
  kind: "direct";
  participant: MessageAuthor;
}

export type MessageConversation = ChannelConversation | DirectConversation;

const OMAR_HADDAD: MessageAuthor = {
  id: "omar-haddad",
  name: "Omar Haddad",
  initials: "OH",
  avatarClassName: "bg-violet-600",
};

const SARA_NABIL: MessageAuthor = {
  id: "sara-nabil",
  name: "Sara Nabil",
  initials: "SN",
  avatarClassName: "bg-blue-500",
};

const LAILA_MANSOUR: MessageAuthor = {
  id: "laila-mansour",
  name: "Laila Mansour",
  initials: "LM",
  avatarClassName: "bg-amber-500",
};

const DEMO_SELF: MessageAuthor = {
  id: "current-user",
  name: "Sara Al-Amri",
  initials: "SA",
  avatarClassName: "bg-violet-600",
};

export const MESSAGES_DEMO_CONVERSATIONS: readonly MessageConversation[] = [
  {
    id: "channel-general",
    kind: "channel",
    name: "general",
    messages: [
      {
        id: "general-1",
        author: OMAR_HADDAD,
        time: "18:01",
        body: "Good evening everyone, Studio A is open for the standup.",
      },
      {
        id: "general-2",
        author: SARA_NABIL,
        time: "18:03",
        body: "On my way, walking over now 🚶",
      },
      {
        id: "general-3",
        author: LAILA_MANSOUR,
        time: "18:10",
        body: "Backend office hours moved to the Lounge today.",
      },
      {
        id: "general-4",
        author: DEMO_SELF,
        time: "18:12",
        body: "Okay, I'll come to you after the session",
        isOwn: true,
      },
    ],
  },
  {
    id: "channel-frontend",
    kind: "channel",
    name: "Frontend",
    messages: [
      {
        id: "frontend-1",
        author: LAILA_MANSOUR,
        time: "17:42",
        body: "Pushed the responsive layout fixes to the shared branch.",
      },
      {
        id: "frontend-2",
        author: OMAR_HADDAD,
        time: "17:45",
        body: "Reviewing the pull request before today's session.",
      },
      {
        id: "frontend-3",
        author: DEMO_SELF,
        time: "17:50",
        body: "Thanks — I'll add the loading skeleton next.",
        isOwn: true,
      },
    ],
  },
  {
    id: "channel-mentors",
    kind: "channel",
    name: "Mentors",
    messages: [
      {
        id: "mentors-1",
        author: OMAR_HADDAD,
        time: "16:20",
        body: "Reminder: the mentor sync moved to 7:30 PM.",
      },
      {
        id: "mentors-2",
        author: SARA_NABIL,
        time: "16:25",
        body: "Noted, I'll update the schedule.",
      },
    ],
  },
  {
    id: "dm-laila-mansour",
    kind: "direct",
    name: "Laila Mansour",
    participant: LAILA_MANSOUR,
    messages: [
      {
        id: "dm-laila-1",
        author: LAILA_MANSOUR,
        time: "17:58",
        body: "Are we still reviewing the dashboard before the standup?",
      },
      {
        id: "dm-laila-2",
        author: DEMO_SELF,
        time: "18:00",
        body: "Yes, joining Studio A in a few minutes.",
        isOwn: true,
      },
    ],
  },
  {
    id: "dm-sara-nabil",
    kind: "direct",
    name: "Sara Nabil",
    participant: SARA_NABIL,
    messages: [
      {
        id: "dm-sara-1",
        author: SARA_NABIL,
        time: "18:04",
        body: "I'm heading to Studio A now.",
      },
      {
        id: "dm-sara-2",
        author: DEMO_SELF,
        time: "18:05",
        body: "See you there.",
        isOwn: true,
      },
    ],
  },
];

export function getConversationTitle(
  conversation: MessageConversation,
): string {
  return conversation.kind === "channel"
    ? `# ${conversation.name}`
    : conversation.name;
}
