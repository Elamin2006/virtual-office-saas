export type AuditLogChangeTone = "removed" | "added";

export interface AuditLogChange {
  value: string;
  tone: AuditLogChangeTone;
}

export interface AuditLogEvent {
  id: string;
  description: string;
  timestamp: string;
  reason?: string;
  changes?: AuditLogChange[];
}
