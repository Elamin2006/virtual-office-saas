export interface FormattedSessionTime {
  iso: string;
  label: string;
}

const sessionDateTimeFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
});

/**
 * Formats a server timestamp for display in the viewer's locale. Returns null
 * when the API did not report a parseable timestamp so callers can show an
 * explicit "Not reported" state instead of a fabricated time.
 */
export function formatSessionLastActive(
  value: string | null,
): FormattedSessionTime | null {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return {
    iso: date.toISOString(),
    label: sessionDateTimeFormatter.format(date),
  };
}
