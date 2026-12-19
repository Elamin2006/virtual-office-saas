import type { AuditLogEvent } from "@/features/audit-log/types/audit-log";

interface AuditLogTimelineProps {
  events: readonly AuditLogEvent[];
}

export function AuditLogTimeline({ events }: AuditLogTimelineProps) {
  if (events.length === 0) {
    return (
      <div className="flex min-h-48 items-center justify-center">
        <p className="text-sm text-muted-foreground">
          No audit activity available.
        </p>
      </div>
    );
  }

  return (
    <ol aria-label="Audit activity history" className="relative space-y-0">
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[5px] w-px bg-slate-300"
      />

      {events.map((event) => (
        <li key={event.id} className="relative pb-6 pl-7 last:pb-0 sm:pb-7">
          <span
            aria-hidden="true"
            className="absolute top-[3px] left-0 size-3 rounded-full border-[3px] border-[#3989ed] bg-white"
          />

          <div className="min-w-0">
            <p className="text-sm font-medium leading-6 text-foreground sm:text-base">
              {event.description}
            </p>

            <p className="mt-0.5 text-xs leading-5 text-muted-foreground sm:text-sm">
              {event.timestamp}
            </p>

            {event.reason && (
              <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
                {event.reason}
              </p>
            )}

            {event.changes && event.changes.length > 0 && (
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                {event.changes.map((change, index) => (
                  <span
                    key={`${event.id}-${index}`}
                    className={
                      change.tone === "removed"
                        ? "inline-flex rounded-sm bg-red-50 px-1.5 py-0.5 text-xs font-medium text-red-600"
                        : "inline-flex rounded-sm bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-700"
                    }
                  >
                    {change.tone === "removed" ? (
                      <s className="decoration-2 decoration-red-600">
                        {change.value}
                      </s>
                    ) : (
                      change.value
                    )}
                  </span>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
