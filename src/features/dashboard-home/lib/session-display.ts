import type { DashboardScheduledSession } from "@/features/dashboard/api/dashboard-api";
import {
  formatStartsIn,
  formatTimeRange,
} from "@/features/dashboard/lib/dashboard-formatters";
import {
  getMinutesUntilStart,
  getSessionPhase,
  getSessionTitle,
} from "@/features/dashboard/lib/dashboard-sessions";
import type {
  DashboardBadgeTone,
  DashboardHeroSession,
  DashboardSessionItem,
} from "@/features/dashboard-home/data/dashboard-home-mock";

const SESSION_ACCENTS = [
  "bg-violet-500",
  "bg-indigo-500",
  "bg-fuchsia-500",
  "bg-cyan-500",
] as const;

export function getSessionScheduleLabel(
  session: DashboardScheduledSession,
  fallbackTimeZone?: string | null,
): string {
  return (
    formatTimeRange(
      session.starts_at,
      session.ends_at,
      session.timezone ?? fallbackTimeZone,
    ) ?? "Time not available"
  );
}

export function getSessionStatusMeta(
  session: DashboardScheduledSession,
  nowMs: number,
  isNext: boolean,
): { statusLabel: string; statusTone: DashboardBadgeTone } {
  const phase = getSessionPhase(session, nowMs);

  if (phase === "ended") {
    return { statusLabel: "Done", statusTone: "success" };
  }

  if (phase === "ongoing") {
    return { statusLabel: "In progress", statusTone: "info" };
  }

  return {
    statusLabel: isNext ? "Next" : "Upcoming",
    statusTone: "info",
  };
}

export function toDashboardSessionItem(
  session: DashboardScheduledSession,
  index: number,
  nextSessionId: string | null,
  nowMs: number,
  fallbackTimeZone?: string | null,
): DashboardSessionItem {
  const status = getSessionStatusMeta(
    session,
    nowMs,
    session.id === nextSessionId,
  );

  return {
    id: session.id,
    title: getSessionTitle(session),
    schedule: getSessionScheduleLabel(session, fallbackTimeZone),
    statusLabel: status.statusLabel,
    statusTone: status.statusTone,
    accentClassName: SESSION_ACCENTS[index % SESSION_ACCENTS.length],
  };
}

interface HeroSessionOptions {
  primaryAction: DashboardHeroSession["primaryAction"];
  secondaryAction?: DashboardHeroSession["secondaryAction"];
}

export function toDashboardHeroSession(
  session: DashboardScheduledSession,
  nowMs: number,
  fallbackTimeZone: string | null,
  options: HeroSessionOptions,
): DashboardHeroSession {
  const phase = getSessionPhase(session, nowMs);
  const minutesUntilStart = getMinutesUntilStart(session, nowMs);

  const eyebrow =
    phase === "ongoing"
      ? "Your session is in progress"
      : minutesUntilStart !== null
        ? `Your next session, ${formatStartsIn(minutesUntilStart)}`
        : "Your next session today";

  return {
    eyebrow,
    title: getSessionTitle(session),
    detail: getSessionScheduleLabel(session, fallbackTimeZone),
    primaryAction: options.primaryAction,
    secondaryAction: options.secondaryAction,
  };
}
