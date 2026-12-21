import { COUNTRIES, type Country } from "@/features/auth/data/login-mock";

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export type CountryCode = Country["id"];

export function normalizePhoneDigits(value: string): string {
  return value
    .replace(/[\s-]/g, "")
    .replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));
}

export function getDialCode(countryCode: CountryCode): string {
  const country = COUNTRIES.find((item) => item.id === countryCode);

  if (!country) {
    throw new Error(`Unsupported country code: ${countryCode}`);
  }

  return country.dialCode;
}

/**
 * Builds the E.164 value expected by the API. National numbers that start with
 * a trunk zero have the zero removed before the dial code is prepended.
 */
export function toE164(dialCode: string, nationalNumber: string): string {
  const normalizedDialCode = dialCode.trim().replace(/[^\d+]/g, "");
  const dialCodeWithPlus = normalizedDialCode.startsWith("+")
    ? normalizedDialCode
    : `+${normalizedDialCode.replace(/^\+/, "")}`;

  const nationalDigits = normalizePhoneDigits(nationalNumber)
    .replace(/\D/g, "")
    .replace(/^0+/, "");

  return `${dialCodeWithPlus}${nationalDigits}`;
}

export function buildInternationalPhone(
  countryCode: CountryCode,
  nationalNumber: string,
): string {
  return toE164(getDialCode(countryCode), nationalNumber);
}
