import type { AuditLogEvent } from "@/features/audit-log/types/audit-log";

export const AUDIT_LOG_EVENTS: readonly AuditLogEvent[] = [
  {
    id: "attendance-edit-4471",
    description: "Mona Adel edited Youssef Kamal’s attendance",
    timestamp: "6:42 PM",
    reason: "Reason: internet outage, ticket #4471",
    changes: [
      {
        value: "Late",
        tone: "removed",
      },
      {
        value: "Excused",
        tone: "added",
      },
    ],
  },
  {
    id: "recording-studio-a",
    description: "Hany Fathy started a recording in Studio A",
    timestamp: "5:10 PM",
  },
  {
    id: "frontend-schedule-change",
    description: "Mona Adel changed the Frontend schedule",
    timestamp: "3:03 PM",
    changes: [
      {
        value: "18:00–22:00",
        tone: "removed",
      },
      {
        value: "17:30–21:30",
        tone: "added",
      },
    ],
  },
  {
    id: "google-drive-reconnected",
    description: "Mona Adel reconnected Google Drive",
    timestamp: "12:20 PM",
  },
  {
    id: "mentor-promotion",
    description: "Layla Mansour was promoted to mentor",
    timestamp: "9:01 AM",
    changes: [
      {
        value: "Student",
        tone: "removed",
      },
      {
        value: "Mentor",
        tone: "added",
      },
    ],
  },
  {
    id: "guest-link-expired",
    description: "Guest link cirvo.app/g/nov-demo expired",
    timestamp: "Yesterday",
  },
  {
    id: "session-revocation",
    description: "Mona Adel revoked Ziad Morsy’s sessions on all devices",
    timestamp: "Yesterday",
    reason: "Reason: phone changed",
  },
];
