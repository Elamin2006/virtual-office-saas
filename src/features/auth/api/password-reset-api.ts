import { apiRequest } from "@/lib/api/client";
import type {
  PasswordResetCodePayload,
  ResetPasswordPayload,
} from "@/features/auth/types/auth";

const PASSWORD_RESET_CODE_PATH = "/auth/password/code";
const PASSWORD_RESET_PATH = "/auth/password/reset";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Success envelopes are not guaranteed to include a human-readable message.
 * Read one only when the server actually returned a non-empty string, so
 * callers can keep their existing localized fallbacks.
 */
function readMessage(payload: unknown): string | null {
  if (!isRecord(payload)) {
    return null;
  }

  const { message } = payload;

  return typeof message === "string" && message.trim().length > 0
    ? message
    : null;
}

/**
 * Requests a 6-digit SMS password-reset code for the given phone number.
 * Authentication cookies, CSRF initialization, retries, and error
 * normalization stay in the shared API client.
 */
export async function requestPasswordResetCode(
  payload: PasswordResetCodePayload,
): Promise<string | null> {
  const response = await apiRequest<unknown>(PASSWORD_RESET_CODE_PATH, {
    method: "POST",
    body: payload,
  });

  return readMessage(response);
}

/**
 * Completes the password reset with the SMS code and the new password.
 */
export async function resetPassword(
  payload: ResetPasswordPayload,
): Promise<string | null> {
  const response = await apiRequest<unknown>(PASSWORD_RESET_PATH, {
    method: "POST",
    body: payload,
  });

  return readMessage(response);
}
