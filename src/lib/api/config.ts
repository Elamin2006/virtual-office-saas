const DEFAULT_API_BASE_URL = "/api/v1";

function normalizeBaseUrl(value: string): string {
  return value.replace(/\/+$/, "");
}

/**
 * Browser-facing API base path. The Next.js rewrites proxy this path to the
 * Laravel backend, so the browser and the Sanctum cookies share one origin.
 */
export const API_BASE_URL = normalizeBaseUrl(
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL,
);

export const XSRF_COOKIE_NAME = "XSRF-TOKEN";
export const XSRF_HEADER_NAME = "X-XSRF-TOKEN";

/**
 * Sanctum expects the CSRF cookie at the API origin root. When the base URL is
 * relative, the same-origin Next.js rewrite handles it.
 */
export function getCsrfCookieUrl(): string {
  if (/^https?:\/\//i.test(API_BASE_URL)) {
    return new URL("/sanctum/csrf-cookie", API_BASE_URL).toString();
  }

  return "/sanctum/csrf-cookie";
}
