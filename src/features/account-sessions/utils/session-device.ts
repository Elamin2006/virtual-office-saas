import type { AuthSession } from "@/features/auth/types/auth";

export type SessionDeviceKind = "desktop" | "mobile" | "tablet" | "unknown";

export interface ParsedSessionDevice {
  browser: string | null;
  operatingSystem: string | null;
  kind: SessionDeviceKind;
}

interface DeviceRule {
  pattern: RegExp;
  name: string;
}

/**
 * Ordered so more specific browsers win before their shared engine tokens
 * (for example Edge and Chrome user agents both contain "Safari/").
 */
const BROWSER_RULES: readonly DeviceRule[] = [
  { pattern: /\bEdg(?:e|A|iOS)?\//i, name: "Microsoft Edge" },
  { pattern: /\bOPR\/|\bOpera\b/i, name: "Opera" },
  { pattern: /\bSamsungBrowser\//i, name: "Samsung Internet" },
  { pattern: /\bFirefox\/|\bFxiOS\//i, name: "Firefox" },
  { pattern: /\bCriOS\//i, name: "Chrome" },
  { pattern: /\bChrome\/|\bChromium\//i, name: "Chrome" },
  { pattern: /\bVersion\/[\d.]+\s.*\bSafari\//i, name: "Safari" },
];

/**
 * Ordered so mobile/derived platforms win before their desktop ancestors
 * (iOS before macOS, Android and ChromeOS before Linux).
 */
const OPERATING_SYSTEM_RULES: readonly DeviceRule[] = [
  { pattern: /\bWindows Phone\b/i, name: "Windows Phone" },
  { pattern: /\bWindows NT\b|\bWindows\b/i, name: "Windows" },
  { pattern: /\biPhone\b|\biPad\b|\biPod\b/i, name: "iOS" },
  { pattern: /\bAndroid\b/i, name: "Android" },
  { pattern: /\bCrOS\b/i, name: "ChromeOS" },
  { pattern: /\bMac OS X\b|\bMacintosh\b/i, name: "macOS" },
  { pattern: /\bLinux\b/i, name: "Linux" },
];

function detectDeviceKind(
  userAgent: string,
  operatingSystem: string | null,
): SessionDeviceKind {
  if (/\biPad\b|\bTablet\b/i.test(userAgent)) {
    return "tablet";
  }

  if (/\bAndroid\b/i.test(userAgent) && !/\bMobile\b/i.test(userAgent)) {
    return "tablet";
  }

  if (/\bMobi\b|\biPhone\b|\biPod\b|\bWindows Phone\b/i.test(userAgent)) {
    return "mobile";
  }

  if (operatingSystem) {
    return "desktop";
  }

  return "unknown";
}

/**
 * Derives a best-effort device description from the server-provided
 * user-agent string. Never infers data the API did not return.
 */
export function parseSessionUserAgent(
  userAgent: string | null,
): ParsedSessionDevice {
  const normalized = userAgent?.trim() ?? "";

  if (!normalized) {
    return { browser: null, operatingSystem: null, kind: "unknown" };
  }

  const browser =
    BROWSER_RULES.find((rule) => rule.pattern.test(normalized))?.name ?? null;

  const operatingSystem =
    OPERATING_SYSTEM_RULES.find((rule) => rule.pattern.test(normalized))
      ?.name ?? null;

  return {
    browser,
    operatingSystem,
    kind: detectDeviceKind(normalized, operatingSystem),
  };
}

export function getSessionDevice(
  session: Pick<AuthSession, "user_agent">,
): ParsedSessionDevice {
  return parseSessionUserAgent(session.user_agent);
}

export function getSessionDeviceLabel(device: ParsedSessionDevice): string {
  if (device.browser && device.operatingSystem) {
    return `${device.browser} on ${device.operatingSystem}`;
  }

  if (device.browser) {
    return device.browser;
  }

  if (device.operatingSystem) {
    return `Unrecognized browser on ${device.operatingSystem}`;
  }

  return "Unrecognized device";
}
