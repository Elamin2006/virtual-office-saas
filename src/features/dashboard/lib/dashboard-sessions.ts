import type { DashboardScheduledSession } from "@/features/dashboard/api/dashboard-api";

export type ScheduledSessionPhase = "upcoming" | "ongoing" | "ended";

export function getSessionStartTimestamp(
  session: Pick<DashboardScheduledSession, "starts_at">,
): number | null {
  const timestamp = Date.parse(session.starts_at);

  return Number.isNaN(timestamp) ? null : timestamp;
}

export function getSessionEndTimestamp(
  session: Pick<DashboardScheduledSession, "ends_at">,
): number | null {
  const timestamp = Date.parse(session.ends_at);

  return Number.isNaN(timestamp) ? null : timestamp;
}

export function getSessionRoomName(
  session: Pick<DashboardScheduledSession, "room">,
): string | null {
  const roomName = session.room?.name?.trim();

  return roomName && roomName.length > 0 ? roomName : null;
}

export function getSessionTitle(
  session: Pick<DashboardScheduledSession, "room">,
): string {
  return getSessionRoomName(session) ?? "Scheduled session";
}

export function getMinutesUntilStart(
  session: Pick<DashboardScheduledSession, "starts_at">,
  nowMs: number,
): number | null {
  const startsAt = getSessionStartTimestamp(session);

  if (startsAt === null) {
    return null;
  }

  return Math.max(0, Math.ceil((startsAt - nowMs) / 60_000));
}

export function getSessionPhase(
  session: DashboardScheduledSession,
  nowMs: number,
): ScheduledSessionPhase {
  const startsAt = getSessionStartTimestamp(session);
  const endsAt = getSessionEndTimestamp(session);

  if (endsAt !== null && endsAt <= nowMs) {
    return "ended";
  }

  if (startsAt !== null && startsAt <= nowMs) {
    return "ongoing";
  }

  return "upcoming";
}

export function sortSessionsByStart(
  sessions: readonly DashboardScheduledSession[],
): DashboardScheduledSession[] {
  return [...sessions].sort((first, second) => {
    const firstStart = getSessionStartTimestamp(first) ?? Number.POSITIVE_INFINITY;
    const secondStart =
      getSessionStartTimestamp(second) ?? Number.POSITIVE_INFINITY;

    return firstStart - secondStart;
  });
}

/**
 * Selects the active member's expected sessions for the day, sorted by start
 * time. `state` must be `scheduled`; excused and cancelled sessions are not
 * expected sessions.
 */
export function getOwnExpectedSessions(
  sessions: readonly DashboardScheduledSession[],
  membershipId: string | null,
): DashboardScheduledSession[] {
  if (!membershipId) {
    return [];
  }

  return sortSessionsByStart(
    sessions.filter(
      (session) =>
        session.state === "scheduled" &&
        session.membership.id === membershipId,
    ),
  );
}

/**
 * Returns the ongoing session if one is active, otherwise the next upcoming
 * expected session. Sessions with unparseable timestamps are ignored.
 */
export function getNextScheduledSession(
  sessions: readonly DashboardScheduledSession[],
  nowMs: number,
): DashboardScheduledSession | null {
  let nextSession: DashboardScheduledSession | null = null;
  let nextStart = Number.POSITIVE_INFINITY;

  for (const session of sessions) {
    if (session.state !== "scheduled") {
      continue;
    }

    const startsAt = getSessionStartTimestamp(session);
    const endsAt = getSessionEndTimestamp(session);

    if (startsAt === null || endsAt === null || endsAt <= nowMs) {
      continue;
    }

    if (startsAt < nextStart) {
      nextSession = session;
      nextStart = startsAt;
    }
  }

  return nextSession;
}
