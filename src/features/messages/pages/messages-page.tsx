"use client";

import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import { getMessagesErrorMessage } from "@/features/messages/lib/messages-view";
import { MessagesPageHeader } from "@/features/messages/components/messages-page-header";
import { MessagesSkeleton } from "@/features/messages/components/messages-skeleton";
import { LiveMessagesPage } from "@/features/messages/pages/live-messages-page";
import { MessagesDemoPage } from "@/features/messages/pages/messages-demo-page";
import { isApiError } from "@/lib/api/errors";

export function MessagesPage() {
  const dashboard = useDashboardContext();

  if (dashboard.isDemoSession) {
    return <MessagesDemoPage />;
  }

  if (dashboard.isPending) {
    return <MessagesSkeleton />;
  }

  if (dashboard.isError) {
    const error = dashboard.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <MessagesPageHeader />

        <DashboardErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Could not load messages"
          }
          message={getMessagesErrorMessage(
            error,
            "Check your connection and try again.",
          )}
          onRetry={() => void dashboard.refetch()}
          isRetrying={dashboard.isFetching}
        />
      </div>
    );
  }

  if (!dashboard.organization || !dashboard.organizationId) {
    return (
      <div className="flex w-full flex-col gap-5">
        <MessagesPageHeader />

        <DashboardErrorState
          title="No active organization"
          message="Your account does not have an active organization membership, so messages can't be loaded."
        />
      </div>
    );
  }

  return (
    <LiveMessagesPage
      key={dashboard.organizationId}
      organizationId={dashboard.organizationId}
      activeMembershipId={dashboard.activeMembershipId}
      timeZone={dashboard.timeZone}
    />
  );
}
