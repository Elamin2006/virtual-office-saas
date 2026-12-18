"use client";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface PreferencesDangerZoneProps {
  onDelete: () => void;
}

export function PreferencesDangerZone({ onDelete }: PreferencesDangerZoneProps) {
  return (
    <section
      aria-labelledby="preferences-danger-zone-title"
      className="rounded-xl border border-destructive/50 bg-card p-5 sm:px-6 sm:py-5"
    >
      <h2
        id="preferences-danger-zone-title"
        className="text-base font-semibold tracking-tight text-foreground"
      >
        Danger zone
      </h2>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground">
            Delete attendance data older than one year
          </p>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            This can&rsquo;t be undone, and it&rsquo;s recorded in the audit
            log.
          </p>
        </div>

        <button
          type="button"
          onClick={onDelete}
          className={`body-sm-medium inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-input bg-transparent px-4 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:self-center ${FOCUS_RING_CLASSES}`}
        >
          Delete data
        </button>
      </div>
    </section>
  );
}
