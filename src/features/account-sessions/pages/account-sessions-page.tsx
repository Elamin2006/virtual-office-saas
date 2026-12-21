"use client";

import { useQueryClient } from "@tanstack/react-query";
import { CircleCheck, LogOut } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { AccountSessionsEmptyState } from "@/features/account-sessions/components/account-sessions-empty-state";
import { AccountSessionsErrorState } from "@/features/account-sessions/components/account-sessions-error-state";
import { AccountSessionsPageHeader } from "@/features/account-sessions/components/account-sessions-page-header";
import { AccountSessionsSkeleton } from "@/features/account-sessions/components/account-sessions-skeleton";
import { AccountSessionsSummary } from "@/features/account-sessions/components/account-sessions-summary";
import { CurrentSessionCard } from "@/features/account-sessions/components/current-session-card";
import { RevokeAllSessionsDialog } from "@/features/account-sessions/components/revoke-all-sessions-dialog";
import { RevokeSessionDialog } from "@/features/account-sessions/components/revoke-session-dialog";
import { SessionCard } from "@/features/account-sessions/components/session-card";
import {
  getSessionDevice,
  getSessionDeviceLabel,
} from "@/features/account-sessions/utils/session-device";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import {
  useAuthSessions,
  useRevokeOtherSessions,
  useRevokeSession,
} from "@/features/auth/hooks/use-auth-sessions";
import type { AuthSession } from "@/features/auth/types/auth";
import { isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

function isUnauthorizedError(error: unknown): boolean {
  return isApiError(error) && error.status === 401;
}

function getMutationErrorMessage(error: unknown, fallback: string): string {
  if (!isApiError(error)) {
    return fallback;
  }

  if (error.status === 401) {
    return "Your session has expired. Sign in again to continue.";
  }

  if (error.status === 404) {
    return "That session is no longer active. It may have already been signed out.";
  }

  return error.message || fallback;
}

function getRevokeAllSuccessMessage(revoked: number): string {
  if (revoked === 0) {
    return "No other active sessions were left to sign out.";
  }

  if (revoked === 1) {
    return "1 other session was signed out.";
  }

  return `${revoked} other sessions were signed out.`;
}

function getLoadErrorMessage(error: unknown): string {
  if (isUnauthorizedError(error)) {
    return "Your session has expired. Sign in again to view your active sessions.";
  }

  if (isApiError(error) && error.message) {
    return error.message;
  }

  return "We couldn't load your active sessions. Check your connection and try again.";
}

export function AccountSessionsPage() {
  const queryClient = useQueryClient();
  const sessionsQuery = useAuthSessions();
  const revokeSessionMutation = useRevokeSession();
  const revokeOtherSessionsMutation = useRevokeOtherSessions();

  const [sessionToRevoke, setSessionToRevoke] = useState<AuthSession | null>(
    null,
  );
  const [isRevokeAllDialogOpen, setIsRevokeAllDialogOpen] = useState(false);
  const [revokeSessionError, setRevokeSessionError] = useState<string | null>(
    null,
  );
  const [revokeAllError, setRevokeAllError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const unauthorizedError = [
    sessionsQuery.error,
    revokeSessionMutation.error,
    revokeOtherSessionsMutation.error,
  ].find(isUnauthorizedError);

  // Reuse the existing /me query so the dashboard guard and session sync
  // handle an expired authentication session the same way as every other page.
  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  if (sessionsQuery.isPending) {
    return <AccountSessionsSkeleton />;
  }

  const sessions = sessionsQuery.data ?? [];
  const currentSession = sessions.find((session) => session.current) ?? null;
  const otherSessions = currentSession
    ? sessions.filter((session) => !session.current)
    : [];

  const loadError = sessionsQuery.error;
  const isUnauthorized = isUnauthorizedError(loadError);

  function openRevokeSessionDialog(session: AuthSession) {
    revokeSessionMutation.reset();
    setRevokeSessionError(null);
    setSuccessMessage(null);
    setSessionToRevoke(session);
  }

  function closeRevokeSessionDialog() {
    if (revokeSessionMutation.isPending) {
      return;
    }

    setSessionToRevoke(null);
    setRevokeSessionError(null);
  }

  function confirmRevokeSession() {
    if (!sessionToRevoke || revokeSessionMutation.isPending) {
      return;
    }

    const target = sessionToRevoke;
    const targetLabel = getSessionDeviceLabel(getSessionDevice(target));

    setRevokeSessionError(null);
    setSuccessMessage(null);

    revokeSessionMutation.mutate(target.id, {
      onSuccess: () => {
        queryClient.setQueryData<AuthSession[]>(
          authQueryKeys.sessions,
          (current) =>
            current
              ? current.filter((session) => session.id !== target.id)
              : current,
        );

        setSessionToRevoke(null);
        setSuccessMessage(`${targetLabel} was signed out.`);
      },
      onError: (error) => {
        setRevokeSessionError(
          getMutationErrorMessage(
            error,
            "We couldn't revoke that session. Please try again.",
          ),
        );

        if (isApiError(error) && error.status === 404) {
          void queryClient.invalidateQueries({
            queryKey: authQueryKeys.sessions,
          });
        }
      },
    });
  }

  function openRevokeAllDialog() {
    if (otherSessions.length === 0) {
      return;
    }

    revokeOtherSessionsMutation.reset();
    setRevokeAllError(null);
    setSuccessMessage(null);
    setIsRevokeAllDialogOpen(true);
  }

  function closeRevokeAllDialog() {
    if (revokeOtherSessionsMutation.isPending) {
      return;
    }

    setIsRevokeAllDialogOpen(false);
    setRevokeAllError(null);
  }

  function confirmRevokeAll() {
    if (revokeOtherSessionsMutation.isPending) {
      return;
    }

    setRevokeAllError(null);
    setSuccessMessage(null);

    revokeOtherSessionsMutation.mutate(undefined, {
      onSuccess: (revoked) => {
        queryClient.setQueryData<AuthSession[]>(
          authQueryKeys.sessions,
          (current) =>
            current ? current.filter((session) => session.current) : current,
        );

        setIsRevokeAllDialogOpen(false);
        setSuccessMessage(getRevokeAllSuccessMessage(revoked));
      },
      onError: (error) => {
        setRevokeAllError(
          getMutationErrorMessage(
            error,
            "We couldn't sign out your other sessions. Please try again.",
          ),
        );
      },
    });
  }

  let content: ReactNode;

  if (sessionsQuery.isError) {
    content = (
      <AccountSessionsErrorState
        title={
          isUnauthorized ? "Session expired" : "Unable to load active sessions"
        }
        message={getLoadErrorMessage(loadError)}
        isUnauthorized={isUnauthorized}
        isRetrying={sessionsQuery.isFetching}
        onRetry={() => {
          void sessionsQuery.refetch();
        }}
      />
    );
  } else if (sessions.length === 0) {
    content = (
      <AccountSessionsEmptyState
        isRefreshing={sessionsQuery.isFetching}
        onRefresh={() => {
          void sessionsQuery.refetch();
        }}
      />
    );
  } else if (!currentSession) {
    content = (
      <AccountSessionsErrorState
        title="Current session not identified"
        message="We couldn't confirm which session belongs to this device, so session actions are disabled to protect your account. Refresh the list or sign in again."
        isRetrying={sessionsQuery.isFetching}
        onRetry={() => {
          void sessionsQuery.refetch();
        }}
      />
    );
  } else {
    content = (
      <>
        <AccountSessionsSummary
          totalCount={sessions.length}
          otherCount={otherSessions.length}
          currentSession={currentSession}
        />

        <CurrentSessionCard session={currentSession} />

        <section
          aria-labelledby="other-sessions-title"
          className="rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h2
                id="other-sessions-title"
                className="text-base font-semibold tracking-tight text-foreground"
              >
                Other active sessions
              </h2>

              <p className="body-sm-regular mt-1 text-muted-foreground">
                {otherSessions.length > 0
                  ? "Devices signed in to your account besides this one."
                  : "No other browsers or devices are signed in to your account."}
              </p>
            </div>

            <button
              type="button"
              onClick={openRevokeAllDialog}
              disabled={otherSessions.length === 0}
              aria-haspopup="dialog"
              className={cn(
                "body-sm-medium inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-lg border border-destructive/40 bg-transparent px-4 text-destructive transition-colors hover:bg-destructive/10 disabled:pointer-events-none disabled:border-border disabled:text-muted-foreground sm:w-auto",
                FOCUS_RING_CLASSES,
              )}
            >
              <LogOut aria-hidden="true" className="size-4" />
              Log out all other devices
            </button>
          </div>

          {otherSessions.length > 0 ? (
            <ul
              aria-label="Other active sessions"
              className="mt-5 flex flex-col gap-3"
            >
              {otherSessions.map((session) => (
                <SessionCard
                  key={session.id}
                  session={session}
                  onRevoke={openRevokeSessionDialog}
                />
              ))}
            </ul>
          ) : (
            <p className="body-sm-regular mt-5 rounded-xl border border-dashed border-border bg-muted/40 px-4 py-5 text-center text-muted-foreground">
              Other sessions will appear here when you sign in on another
              browser or device.
            </p>
          )}
        </section>
      </>
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <AccountSessionsPageHeader />

      {!sessionsQuery.isError && successMessage ? (
        <p
          role="status"
          className="body-sm-medium flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200"
        >
          <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{successMessage}</span>
        </p>
      ) : null}

      {content}

      {sessionToRevoke ? (
        <RevokeSessionDialog
          session={sessionToRevoke}
          isPending={revokeSessionMutation.isPending}
          errorMessage={revokeSessionError}
          onClose={closeRevokeSessionDialog}
          onConfirm={confirmRevokeSession}
        />
      ) : null}

      {isRevokeAllDialogOpen ? (
        <RevokeAllSessionsDialog
          otherSessionCount={otherSessions.length}
          isPending={revokeOtherSessionsMutation.isPending}
          errorMessage={revokeAllError}
          onClose={closeRevokeAllDialog}
          onConfirm={confirmRevokeAll}
        />
      ) : null}
    </div>
  );
}
