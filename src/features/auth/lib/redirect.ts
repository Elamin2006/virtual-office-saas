import { PATHS } from "@/lib/paths";

/**
 * Accepts only internal absolute paths. Protocol-relative and external URLs
 * fall back to the dashboard.
 */
export function getSafeNextPath(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return PATHS.dashboard;
  }

  try {
    const url = new URL(value, "http://cirvo.internal");

    if (url.origin !== "http://cirvo.internal") {
      return PATHS.dashboard;
    }

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return PATHS.dashboard;
  }
}
