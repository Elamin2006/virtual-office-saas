"use client";

import { useQueryClient } from "@tanstack/react-query";
import { CircleCheck } from "lucide-react";
import { useEffect, useState } from "react";

import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import type { WorkspaceRecord } from "@/features/workspaces/api/workspaces-api";
import { LiveWorkspaceRooms } from "@/features/workspaces/components/live-workspace-rooms";
import { WorkspaceCard } from "@/features/workspaces/components/workspace-card";
import { WorkspaceDeleteDialog } from "@/features/workspaces/components/workspace-delete-dialog";
import {
  WorkspaceFormDialog,
  type WorkspaceFormSubmitPayload,
} from "@/features/workspaces/components/workspace-form-dialog";
import { WorkspacesErrorState } from "@/features/workspaces/components/workspaces-error-state";
import { WorkspacesPageHeader } from "@/features/workspaces/components/workspaces-page-header";
import { WorkspacesPagination } from "@/features/workspaces/components/workspaces-pagination";
import { WorkspacesSkeleton } from "@/features/workspaces/components/workspaces-skeleton";
import {
  useCreateWorkspace,
  useDeleteWorkspace,
  useUpdateWorkspace,
  useWorkspace,
  useWorkspaces,
} from "@/features/workspaces/hooks/use-workspaces";
import {
  formatWorkspacesSummary,
  getWorkspaceName,
  getWorkspacesActionErrorMessage,
  getWorkspacesLoadErrorMessage,
  getWorkspaceRooms,
} from "@/features/workspaces/lib/workspace-display";
import { isApiError } from "@/lib/api/errors";

type WorkspaceDialogState =
  | { mode: "create" }
  | { mode: "edit"; workspace: WorkspaceRecord }
  | null;

interface LiveWorkspacesPageProps {
  organizationId: string;
  organizationName: string;
  timeZone: string | null;
  canManageWorkspaces: boolean;
  canManageRooms: boolean;
}

export function LiveWorkspacesPage({
  organizationId,
  organizationName,
  timeZone,
  canManageWorkspaces,
  canManageRooms,
}: LiveWorkspacesPageProps) {
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<string | null>(
    null,
  );
  const [workspaceDialog, setWorkspaceDialog] =
    useState<WorkspaceDialogState>(null);
  const [deleteTarget, setDeleteTarget] = useState<WorkspaceRecord | null>(
    null,
  );
  const [deleteDialogError, setDeleteDialogError] = useState<string | null>(
    null,
  );
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const workspacesQuery = useWorkspaces(organizationId, { page });
  const items = workspacesQuery.data?.items ?? [];
  const meta = workspacesQuery.data?.meta ?? null;

  const effectiveSelectedId =
    selectedWorkspaceId && items.some((item) => item.id === selectedWorkspaceId)
      ? selectedWorkspaceId
      : (items[0]?.id ?? null);
  const selectedSummary =
    items.find((item) => item.id === effectiveSelectedId) ?? null;

  const detailQuery = useWorkspace(organizationId, effectiveSelectedId);

  const createWorkspaceMutation = useCreateWorkspace(organizationId);
  const updateWorkspaceMutation = useUpdateWorkspace(organizationId);
  const deleteWorkspaceMutation = useDeleteWorkspace(organizationId);

  const unauthorizedError = [
    workspacesQuery.error,
    detailQuery.error,
    createWorkspaceMutation.error,
    updateWorkspaceMutation.error,
    deleteWorkspaceMutation.error,
  ].find((error) => isApiError(error) && error.status === 401);

  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  if (workspacesQuery.isPending) {
    return <WorkspacesSkeleton />;
  }

  if (workspacesQuery.isError && !workspacesQuery.data) {
    const error = workspacesQuery.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <WorkspacesPageHeader
          summary={`Workspaces in ${organizationName}`}
          canCreate={false}
          onCreate={() => undefined}
        />

        <WorkspacesErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load workspaces"
          }
          message={getWorkspacesLoadErrorMessage(error)}
          isUnauthorized={isUnauthorized}
          onRetry={() => void workspacesQuery.refetch()}
          isRetrying={workspacesQuery.isFetching}
        />
      </div>
    );
  }

  const summary = workspacesQuery.data
    ? `${formatWorkspacesSummary(workspacesQuery.data)} in ${organizationName}`
    : `Workspaces in ${organizationName}`;

  const selectedWorkspace = detailQuery.data ?? selectedSummary;
  const isRoomsDetailLoading =
    Boolean(effectiveSelectedId) && detailQuery.isPending;

  function clearFeedback() {
    setSuccessMessage(null);
  }

  function openCreateDialog() {
    if (!canManageWorkspaces) {
      return;
    }

    clearFeedback();
    setWorkspaceDialog({ mode: "create" });
  }

  function openEditDialog(workspace: WorkspaceRecord) {
    if (!canManageWorkspaces) {
      return;
    }

    clearFeedback();
    setWorkspaceDialog({ mode: "edit", workspace });
  }

  function closeWorkspaceDialog() {
    if (createWorkspaceMutation.isPending || updateWorkspaceMutation.isPending) {
      return;
    }

    setWorkspaceDialog(null);
  }

  async function handleWorkspaceSubmit(payload: WorkspaceFormSubmitPayload) {
    if (!workspaceDialog) {
      return;
    }

    clearFeedback();

    if (workspaceDialog.mode === "edit") {
      const workspaceId = workspaceDialog.workspace.id;

      await updateWorkspaceMutation.mutateAsync({
        workspaceId,
        name: payload.name,
        map: payload.map,
      });

      setWorkspaceDialog(null);
      setSuccessMessage(
        `Workspace "${payload.name}" was updated in ${organizationName}.`,
      );

      return;
    }

    const created = await createWorkspaceMutation.mutateAsync(payload);

    setWorkspaceDialog(null);
    setSelectedWorkspaceId(created.id);
    setPage(1);
    setSuccessMessage(
      `Workspace "${payload.name}" was created in ${organizationName}.`,
    );
  }

  function openDeleteDialog(workspace: WorkspaceRecord) {
    if (!canManageWorkspaces) {
      return;
    }

    clearFeedback();
    setDeleteDialogError(null);
    setDeleteTarget(workspace);
  }

  function closeDeleteDialog() {
    if (deleteWorkspaceMutation.isPending) {
      return;
    }

    setDeleteTarget(null);
    setDeleteDialogError(null);
  }

  function confirmDeleteWorkspace() {
    if (!deleteTarget || deleteWorkspaceMutation.isPending) {
      return;
    }

    const target = deleteTarget;
    const name = getWorkspaceName(target);
    const deletingSelected = target.id === effectiveSelectedId;
    const isOnlyOnPage = items.length <= 1;

    setDeleteDialogError(null);
    setSuccessMessage(null);

    deleteWorkspaceMutation.mutate(target.id, {
      onSuccess: () => {
        setDeleteTarget(null);

        if (deletingSelected) {
          setSelectedWorkspaceId(null);
        }

        if (page > 1 && isOnlyOnPage) {
          setPage(page - 1);
        }

        setSuccessMessage(
          `Workspace "${name}" was deleted from ${organizationName}.`,
        );
      },
      onError: (error) => {
        setDeleteDialogError(
          getWorkspacesActionErrorMessage(
            error,
            "We couldn't delete that workspace. Please try again.",
          ),
        );
      },
    });
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <WorkspacesPageHeader
        summary={summary}
        canCreate={canManageWorkspaces}
        onCreate={openCreateDialog}
      />

      {successMessage ? (
        <p
          role="status"
          className="body-sm-medium flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200"
        >
          <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{successMessage}</span>
        </p>
      ) : null}

      <section
        aria-label="Organization workspaces"
        className="rounded-2xl border border-border bg-card p-4 sm:p-6"
      >
        {workspacesQuery.isError && workspacesQuery.data ? (
          <DashboardErrorState
            compact
            className="mb-4"
            title="Couldn't refresh workspaces"
            message={getWorkspacesLoadErrorMessage(workspacesQuery.error)}
            onRetry={() => void workspacesQuery.refetch()}
            isRetrying={workspacesQuery.isFetching}
          />
        ) : null}

        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center">
            <p className="body-md-medium font-semibold text-foreground">
              No workspaces yet
            </p>

            <p className="body-sm-regular mt-1 text-muted-foreground">
              {canManageWorkspaces
                ? "Create the first workspace to define its map and rooms."
                : "Workspaces created by organization admins will appear here."}
            </p>
          </div>
        ) : (
          <ul className="grid gap-5 lg:grid-cols-2">
            {items.map((workspace) => (
              <li key={workspace.id} className="min-w-0">
                <WorkspaceCard
                  workspace={workspace}
                  isSelected={workspace.id === effectiveSelectedId}
                  canManage={canManageWorkspaces}
                  timeZone={timeZone}
                  onSelect={(target) => {
                    clearFeedback();
                    setSelectedWorkspaceId(target.id);
                  }}
                  onEdit={openEditDialog}
                  onDelete={openDeleteDialog}
                />
              </li>
            ))}
          </ul>
        )}

        {meta ? (
          <WorkspacesPagination
            meta={meta}
            itemCount={items.length}
            isFetching={workspacesQuery.isFetching}
            onPageChange={setPage}
          />
        ) : null}
      </section>

      {effectiveSelectedId ? (
        <div className="flex flex-col gap-4">
          {detailQuery.isError ? (
            <DashboardErrorState
              compact
              title="Couldn't refresh workspace rooms"
              message={getWorkspacesLoadErrorMessage(detailQuery.error)}
              onRetry={() => void detailQuery.refetch()}
              isRetrying={detailQuery.isFetching}
            />
          ) : null}

          {selectedWorkspace ? (
            isRoomsDetailLoading ? (
              <div className="rounded-2xl border border-border bg-card px-6 py-10 text-center">
                <p className="body-sm-regular text-muted-foreground">
                  Loading workspace rooms…
                </p>
              </div>
            ) : (
              <LiveWorkspaceRooms
                key={selectedWorkspace.id}
                organizationId={organizationId}
                workspace={selectedWorkspace}
                canManage={canManageRooms}
              />
            )
          ) : null}
        </div>
      ) : null}

      {workspaceDialog ? (
        <WorkspaceFormDialog
          key={
            workspaceDialog.mode === "edit"
              ? `edit-${workspaceDialog.workspace.id}`
              : "create"
          }
          mode={workspaceDialog.mode}
          initialWorkspace={
            workspaceDialog.mode === "edit"
              ? workspaceDialog.workspace
              : null
          }
          onClose={closeWorkspaceDialog}
          onSubmit={handleWorkspaceSubmit}
        />
      ) : null}

      {deleteTarget ? (
        <WorkspaceDeleteDialog
          key={deleteTarget.id}
          workspaceName={getWorkspaceName(deleteTarget)}
          roomsCount={getWorkspaceRooms(deleteTarget).length}
          isPending={deleteWorkspaceMutation.isPending}
          errorMessage={deleteDialogError}
          onClose={closeDeleteDialog}
          onConfirm={confirmDeleteWorkspace}
        />
      ) : null}
    </div>
  );
}
