import type { CountryCode } from "@/features/auth/lib/phone";

const PASSWORD_RESET_STORAGE_KEY = "cirvo.password-reset";

export interface PasswordResetTarget {
  phone: string;
  country: CountryCode;
}

const COUNTRY_CODES: readonly CountryCode[] = ["EG", "AE", "SD"];

function isCountryCode(value: unknown): value is CountryCode {
  return (
    typeof value === "string" &&
    COUNTRY_CODES.includes(value as CountryCode)
  );
}

export function savePasswordResetTarget(target: PasswordResetTarget): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(
      PASSWORD_RESET_STORAGE_KEY,
      JSON.stringify(target),
    );
  } catch {
    // Session storage can be unavailable in restricted browser modes.
  }
}

export function readPasswordResetTarget(): PasswordResetTarget | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedValue = window.sessionStorage.getItem(
      PASSWORD_RESET_STORAGE_KEY,
    );

    if (!storedValue) {
      return null;
    }

    const parsedValue: unknown = JSON.parse(storedValue);

    if (typeof parsedValue !== "object" || parsedValue === null) {
      return null;
    }

    const target = parsedValue as Record<string, unknown>;

    if (
      typeof target.phone !== "string" ||
      !target.phone.startsWith("+") ||
      !isCountryCode(target.country)
    ) {
      return null;
    }

    return { phone: target.phone, country: target.country };
  } catch {
    return null;
  }
}

export function clearPasswordResetTarget(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.removeItem(PASSWORD_RESET_STORAGE_KEY);
  } catch {
    // Ignore storage errors when session storage is unavailable.
  }
}
