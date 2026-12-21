export type ApiFieldErrors = Readonly<Record<string, readonly string[]>>;

export class ApiError extends Error {
  readonly status: number;
  readonly errors: ApiFieldErrors;
  readonly requestId: string | null;

  constructor(
    status: number,
    message: string,
    errors: ApiFieldErrors = {},
    requestId: string | null = null,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
    this.requestId = requestId;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function getFirstFieldError(
  error: ApiError,
  field: string,
): string | null {
  const messages = error.errors[field];

  return messages && messages.length > 0 ? messages[0] : null;
}
