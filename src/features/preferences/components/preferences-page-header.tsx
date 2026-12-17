const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface PreferencesPageHeaderProps {
  formId: string;
}

export function PreferencesPageHeader({ formId }: PreferencesPageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-heading-32 font-bold tracking-tight text-foreground">
          Preferences
        </h1>

        <p className="body-sm-regular mt-1.5 text-muted-foreground">
          Organization rules that shape attendance and access.
        </p>
      </div>

      <button
        type="submit"
        form={formId}
        className={`button-primary body-md-medium inline-flex h-9 shrink-0 items-center justify-center rounded-lg px-4 transition ${FOCUS_RING_CLASSES}`}
      >
        Save change
      </button>
    </header>
  );
}
