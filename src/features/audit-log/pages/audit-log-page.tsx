import { AuditLogTimeline } from "@/features/audit-log/components/audit-log-timeline";
import { AUDIT_LOG_EVENTS } from "@/features/audit-log/data/audit-log-mock";

export function AuditLogPage() {
  return (
    <div className="flex w-full flex-col gap-5">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Audit log
        </h1>

        <p className="text-sm leading-6 text-muted-foreground sm:text-base">
          Append-only. Shows who changed what, when, and why.
        </p>
      </header>

      <section
        aria-label="Audit log events"
        className="rounded-[22px] border border-border bg-card p-5 sm:p-7 lg:p-8"
      >
        <AuditLogTimeline events={AUDIT_LOG_EVENTS} />
      </section>
    </div>
  );
}
