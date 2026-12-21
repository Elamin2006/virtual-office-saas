import {
  API_BASE_URL,
  getCsrfCookieUrl,
  XSRF_COOKIE_NAME,
  XSRF_HEADER_NAME,
} from "@/lib/api/config";
import { ApiError, type ApiFieldErrors } from "@/lib/api/errors";

type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

const MUTATION_METHODS: ReadonlySet<ApiMethod> = new Set([
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
]);

export interface ApiRequestOptions {
  method?: ApiMethod;
  body?: unknown;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

interface ErrorPayload {
  message?: unknown;
  errors?: unknown;
}

let csrfRequest: Promise<void> | null = null;
let hasRequestedCsrf = false;

function safeDecodeCookieValue(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function readCookie(name: string): string | null {
  if (typeof document === "undefined") {
    return null;
  }

  const prefix = `${name}=`;

  for (const part of document.cookie.split(";")) {
    const trimmed = part.trim();

    if (trimmed.startsWith(prefix)) {
      return safeDecodeCookieValue(trimmed.slice(prefix.length));
    }
  }

  return null;
}

function getAcceptLanguage(): string {
  if (typeof document === "undefined") {
    return "en";
  }

  return document.documentElement.lang === "ar" ? "ar" : "en";
}

function buildUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${API_BASE_URL}${normalizedPath}`;
}

function parseFieldErrors(value: unknown): ApiFieldErrors {
  if (typeof value !== "object" || value === null) {
    return {};
  }

  const fieldErrors: Record<string, string[]> = {};

  for (const [field, messages] of Object.entries(
    value as Record<string, unknown>,
  )) {
    if (!Array.isArray(messages)) {
      continue;
    }

    const stringMessages = messages.filter(
      (message): message is string => typeof message === "string",
    );

    if (stringMessages.length > 0) {
      fieldErrors[field] = stringMessages;
    }
  }

  return fieldErrors;
}

async function parseResponseBody(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return null;
  }

  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

function requestCsrfCookie(): Promise<void> {
  if (csrfRequest) {
    return csrfRequest;
  }

  csrfRequest = fetch(getCsrfCookieUrl(), {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new ApiError(
          response.status,
          "Unable to initialize CSRF protection.",
        );
      }

      hasRequestedCsrf = true;
    })
    .finally(() => {
      csrfRequest = null;
    });

  return csrfRequest;
}

/**
 * Initializes the Sanctum CSRF cookie before a mutation. A 419 response is
 * retried once with a freshly requested token.
 */
export async function ensureCsrfCookie(force = false): Promise<void> {
  if (!force && hasRequestedCsrf && readCookie(XSRF_COOKIE_NAME)) {
    return;
  }

  await requestCsrfCookie();
}

async function executeRequest<T>(
  path: string,
  options: ApiRequestOptions,
  isRetry: boolean,
): Promise<T> {
  const method = options.method ?? "GET";
  const isMutation = MUTATION_METHODS.has(method);

  if (isMutation) {
    await ensureCsrfCookie(isRetry);
  }

  const headers = new Headers({
    Accept: "application/json",
    "Accept-Language": getAcceptLanguage(),
  });

  for (const [name, value] of Object.entries(options.headers ?? {})) {
    headers.set(name, value);
  }

  let requestBody: BodyInit | undefined;

  if (options.body !== undefined && options.body !== null) {
    if (
      typeof FormData !== "undefined" &&
      options.body instanceof FormData
    ) {
      requestBody = options.body;
    } else {
      headers.set("Content-Type", "application/json");
      requestBody = JSON.stringify(options.body);
    }
  }

  if (isMutation) {
    const xsrfToken = readCookie(XSRF_COOKIE_NAME);

    if (xsrfToken) {
      headers.set(XSRF_HEADER_NAME, xsrfToken);
    }
  }

  const response = await fetch(buildUrl(path), {
    method,
    headers,
    body: requestBody,
    credentials: "include",
    signal: options.signal,
    cache: "no-store",
  });

  if (response.status === 419 && isMutation && !isRetry) {
    // The retry forces a fresh CSRF cookie before replaying the mutation once.
    return executeRequest<T>(path, options, true);
  }

  const payload = await parseResponseBody(response);

  if (!response.ok) {
    const errorPayload =
      typeof payload === "object" && payload !== null
        ? (payload as ErrorPayload)
        : {};

    const message =
      typeof errorPayload.message === "string" &&
      errorPayload.message.trim().length > 0
        ? errorPayload.message
        : response.statusText || "Request failed.";

    throw new ApiError(
      response.status,
      message,
      parseFieldErrors(errorPayload.errors),
      response.headers.get("x-request-id"),
    );
  }

  return payload as T;
}

/**
 * Centralized native fetch client. Sanctum cookie sessions are authoritative;
 * no bearer token is stored in the browser.
 */
export function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  return executeRequest<T>(path, options, false);
}
