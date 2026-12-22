"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import { getSafeExternalUrl } from "@/features/dashboard/lib/dashboard-formatters";
import { ChangeDriveFolderDialog } from "@/features/recordings/components/change-drive-folder-dialog";
import { DeleteRecordingDialog } from "@/features/recordings/components/delete-recording-dialog";
import { DisconnectDriveDialog } from "@/features/recordings/components/disconnect-drive-dialog";
import { DriveConnectionCard } from "@/features/recordings/components/drive-connection-card";
import { RecordingDetailDialog } from "@/features/recordings/components/recording-detail-dialog";
import { RecordingsPageHeader } from "@/features/recordings/components/recordings-page-header";
import { RecordingsSkeleton } from "@/features/recordings/components/recordings-skeleton";
import {
  RecordingsTable,
  type RecordingRowAction,
} from "@/features/recordings/components/recordings-table";
import type { RecordingRow } from "@/features/recordings/data/recordings-mock";
import {
  recordingsQueryKeys,
  useConnectDrive,
  useDeleteRecording,
  useDisconnectDrive,
  useDriveConnection,
  useRecordingsList,
  useRetryRecordingUpload,
  useStopRecording,
} from "@/features/recordings/hooks/use-recordings";
import {
  getRecordingsErrorMessage,
  mapDriveConnection,
  mapRecordingListToRows,
} from "@/features/recordings/lib/recordings-display";
import { isApiError } from "@/lib/api/errors";

const RECORDINGS_RETURN_PATH = "/dashboard/recordings";
const CHANGE_FOLDER_DESCRIPTION =
  "Choose the organization folder where finished recordings upload. Saving starts Google Drive authorization and redirects you to Google. Files already in Drive stay in their current folder.";

interface LiveRecordingsPageProps {
  organizationId: string;
  organizationName: string;
  timeZone: string | null;
  activeMembershipId: string | null;
  canManageDrive: boolean;
  canManageRecordings: boolean;
}

interface Notice {
  kind: "success" | "error";
  message: string;
}

interface PendingRowAction {
  rowId: string;
  action: RecordingRowAction;
}

function getDriveResultNotice(driveResult: string | null): Notice | null {
  if (driveResult === "connected") {
    return {
      kind: "success",
      message: "Google Drive is connected.",
    };
  }

  if (driveResult === "error") {
    return {
      kind: "error",
      message:
        "Google Drive authorization did not complete. Check the connection details and try again.",
    };
  }

  return null;
}

export function LiveRecordingsPage({
  organizationId,
  organizationName,
  timeZone,
  activeMembershipId,
  canManageDrive,
  canManageRecordings,
}: LiveRecordingsPageProps) {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const driveResult = searchParams.get("drive");

  const [notice, setNotice] = useState<Notice | null>(() =>
    getDriveResultNotice(driveResult),
  );
  const [isChangeFolderOpen, setIsChangeFolderOpen] = useState(false);
  const [folderDialogError, setFolderDialogError] = useState<string | null>(
    null,
  );
  const [isDisconnectOpen, setIsDisconnectOpen] = useState(false);
  const [disconnectError, setDisconnectError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<RecordingRow | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [detailTargetId, setDetailTargetId] = useState<string | null>(null);
  const [pendingRowAction, setPendingRowAction] =
    useState<PendingRowAction | null>(null);

  const recordingsQuery = useRecordingsList(organizationId);
  const driveQuery = useDriveConnection(organizationId, canManageDrive);
  const connectDriveMutation = useConnectDrive(organizationId);
  const disconnectDriveMutation = useDisconnectDrive(organizationId);
  const stopRecordingMutation = useStopRecording(organizationId);
  const retryUploadMutation = useRetryRecordingUpload(organizationId);
  const deleteRecordingMutation = useDeleteRecording(organizationId);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const params = new URLSearchParams(window.location.search);

    if (!params.has("drive")) {
      return;
    }

    if (canManageDrive) {
      void queryClient.invalidateQueries({
        queryKey: recordingsQueryKeys.drive(organizationId),
      });
    }

    params.delete("drive");
    const nextQuery = params.toString();
    const nextUrl = `${window.location.pathname}${
      nextQuery ? `?${nextQuery}` : ""
    }${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  }, [canManageDrive, organizationId, queryClient]);

  const unauthorizedError = [
    recordingsQuery.error,
    driveQuery.error,
    connectDriveMutation.error,
    disconnectDriveMutation.error,
    stopRecordingMutation.error,
    retryUploadMutation.error,
    deleteRecordingMutation.error,
  ].find((error) => isApiError(error) && error.status === 401);

  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  const rows = useMemo(
    () =>
      mapRecordingListToRows(recordingsQuery.data?.items ?? [], timeZone),
    [recordingsQuery.data, timeZone],
  );

  if (
    recordingsQuery.isPending ||
    (canManageDrive && driveQuery.isPending)
  ) {
    return <RecordingsSkeleton />;
  }

  if (recordingsQuery.isError && !recordingsQuery.data) {
    const isUnauthorized =
      isApiError(recordingsQuery.error) && recordingsQuery.error.status === 401;
    const isForbidden =
      isApiError(recordingsQuery.error) && recordingsQuery.error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <RecordingsPageHeader
          title="Recordings"
          description="Finished recordings upload to Google Drive automatically."
        />

        <DashboardErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load recordings"
          }
          message={getRecordingsErrorMessage(
            recordingsQuery.error,
            "Check your connection and try again.",
          )}
          onRetry={() => void recordingsQuery.refetch()}
          isRetrying={recordingsQuery.isFetching}
        />
      </div>
    );
  }

  const connection = driveQuery.data
    ? mapDriveConnection(driveQuery.data)
    : null;

  function openChangeFolderDialog() {
    if (!canManageDrive) {
      return;
    }

    setNotice(null);
    setFolderDialogError(null);
    setIsChangeFolderOpen(true);
  }

  function redirectToAuthorization(authorizationUrl: string) {
    const safeUrl = getSafeExternalUrl(authorizationUrl);

    if (!safeUrl) {
      throw new Error(
        "The server returned an invalid Google Drive authorization URL.",
      );
    }

    window.location.assign(safeUrl);
  }

  async function handleFolderSaved(folderPath: string) {
    setFolderDialogError(null);

    try {
      const authorizationUrl = await connectDriveMutation.mutateAsync({
        folderName: folderPath,
        returnPath: RECORDINGS_RETURN_PATH,
      });

      redirectToAuthorization(authorizationUrl);
      setIsChangeFolderOpen(false);
    } catch (error) {
      setFolderDialogError(
        getRecordingsErrorMessage(
          error,
          "Could not start Google Drive authorization.",
        ),
      );
    }
  }

  async function handleReconnect() {
    setNotice(null);

    try {
      const authorizationUrl = await connectDriveMutation.mutateAsync({
        returnPath: RECORDINGS_RETURN_PATH,
      });

      redirectToAuthorization(authorizationUrl);
    } catch (error) {
      setNotice({
        kind: "error",
        message: getRecordingsErrorMessage(
          error,
          "Could not start Google Drive authorization.",
        ),
      });
    }
  }

  function openDisconnectDialog() {
    if (!canManageDrive) {
      return;
    }

    setNotice(null);
    setDisconnectError(null);
    setIsDisconnectOpen(true);
  }

  function closeDisconnectDialog() {
    if (disconnectDriveMutation.isPending) {
      return;
    }

    setIsDisconnectOpen(false);
    setDisconnectError(null);
  }

  function handleDisconnectConfirm() {
    if (disconnectDriveMutation.isPending) {
      return;
    }

    setDisconnectError(null);
    setNotice(null);

    disconnectDriveMutation.mutate(undefined, {
      onSuccess: () => {
        setIsDisconnectOpen(false);
        setNotice({
          kind: "success",
          message:
            "Google Drive was disconnected. Files already in Drive stay there.",
        });
      },
      onError: (error) => {
        setDisconnectError(
          getRecordingsErrorMessage(
            error,
            "Could not disconnect Google Drive.",
          ),
        );
      },
    });
  }

  function handleOpenInDrive(row: RecordingRow) {
    const safeUrl = getSafeExternalUrl(row.driveUrl);

    if (!safeUrl) {
      setNotice({
        kind: "error",
        message: `"${row.sessionName}" does not have a Google Drive link yet.`,
      });

      return;
    }

    window.open(safeUrl, "_blank", "noopener,noreferrer");
  }

  function handleRetryUpload(row: RecordingRow) {
    if (!canManageRecordings || pendingRowAction) {
      return;
    }

    setNotice(null);
    setPendingRowAction({ rowId: row.id, action: "retry" });

    retryUploadMutation.mutate(
      { recordingId: row.id },
      {
        onSuccess: () => {
          setNotice({
            kind: "success",
            message: `Retry requested for "${row.sessionName}".`,
          });
        },
        onError: (error) => {
          setNotice({
            kind: "error",
            message: getRecordingsErrorMessage(
              error,
              "Could not retry the Google Drive upload.",
            ),
          });
        },
        onSettled: () => {
          setPendingRowAction(null);
        },
      },
    );
  }

  function handleStopRecording(row: RecordingRow) {
    if (pendingRowAction) {
      return;
    }

    setNotice(null);
    setPendingRowAction({ rowId: row.id, action: "stop" });

    stopRecordingMutation.mutate(
      { recordingId: row.id },
      {
        onSuccess: () => {
          setNotice({
            kind: "success",
            message:
              "Recording stopped. It will upload to Google Drive automatically.",
          });
        },
        onError: (error) => {
          setNotice({
            kind: "error",
            message: getRecordingsErrorMessage(
              error,
              "Could not stop the recording.",
            ),
          });
        },
        onSettled: () => {
          setPendingRowAction(null);
        },
      },
    );
  }

  function openDeleteDialog(row: RecordingRow) {
    if (!canManageRecordings) {
      return;
    }

    setNotice(null);
    setDeleteError(null);
    setDeleteTarget(row);
  }

  function closeDeleteDialog() {
    if (deleteRecordingMutation.isPending) {
      return;
    }

    setDeleteTarget(null);
    setDeleteError(null);
  }

  function confirmDeleteRecording() {
    if (!deleteTarget || deleteRecordingMutation.isPending) {
      return;
    }

    const target = deleteTarget;

    setDeleteError(null);
    setNotice(null);
    setPendingRowAction({ rowId: target.id, action: "delete" });

    deleteRecordingMutation.mutate(
      { recordingId: target.id },
      {
        onSuccess: () => {
          setDeleteTarget(null);
          setNotice({
            kind: "success",
            message: `"${target.sessionName}" was deleted from Cirvo and Google Drive.`,
          });
        },
        onError: (error) => {
          setDeleteError(
            getRecordingsErrorMessage(
              error,
              "Could not delete the recording.",
            ),
          );
        },
        onSettled: () => {
          setPendingRowAction(null);
        },
      },
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <RecordingsPageHeader
        title="Recordings"
        description="Finished recordings upload to Google Drive automatically."
      />

      {notice ? (
        <p
          role={notice.kind === "error" ? "alert" : "status"}
          className={
            notice.kind === "error"
              ? "body-xs-regular rounded-lg border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-destructive"
              : "body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
          }
        >
          {notice.message}
        </p>
      ) : null}

      {!canManageDrive ? (
        <section
          aria-label="Google Drive connection"
          className="rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
          <h2 className="body-md-medium font-semibold text-foreground">
            Google Drive
          </h2>
          <p className="body-sm-regular mt-0.5 text-muted-foreground">
            Only organization admins can view and manage the Google Drive
            connection for {organizationName}.
          </p>
        </section>
      ) : driveQuery.isError ? (
        <DashboardErrorState
          compact
          title={
            isApiError(driveQuery.error) && driveQuery.error.status === 401
              ? "Session expired"
              : isApiError(driveQuery.error) && driveQuery.error.status === 403
                ? "Access denied"
                : "Could not load the Google Drive connection"
          }
          message={getRecordingsErrorMessage(
            driveQuery.error,
            "Check the Google Drive connection and try again.",
          )}
          onRetry={() => void driveQuery.refetch()}
          isRetrying={driveQuery.isFetching}
        />
      ) : connection ? (
        <DriveConnectionCard
          connection={connection}
          isConnecting={connectDriveMutation.isPending}
          isDisconnecting={disconnectDriveMutation.isPending}
          onChangeFolder={openChangeFolderDialog}
          onDisconnect={openDisconnectDialog}
          onReconnect={() => {
            void handleReconnect();
          }}
        />
      ) : null}

      <section
        aria-label="Recording upload history"
        className="rounded-2xl border border-border bg-card p-4 sm:p-6"
      >
        {recordingsQuery.isError && recordingsQuery.data ? (
          <DashboardErrorState
            compact
            className="mb-4"
            title="Couldn't refresh recordings"
            message={getRecordingsErrorMessage(
              recordingsQuery.error,
              "Try again in a moment.",
            )}
            onRetry={() => void recordingsQuery.refetch()}
            isRetrying={recordingsQuery.isFetching}
          />
        ) : null}

        <RecordingsTable
          rows={rows}
          onOpenInDrive={handleOpenInDrive}
          onRetryUpload={handleRetryUpload}
          onStopRecording={handleStopRecording}
          onDeleteRecording={openDeleteDialog}
          onViewDetails={(row) => setDetailTargetId(row.id)}
          canManageRecordings={canManageRecordings}
          activeMembershipId={activeMembershipId}
          pendingRowId={pendingRowAction?.rowId ?? null}
          pendingAction={pendingRowAction?.action ?? null}
        />
      </section>

      {isChangeFolderOpen ? (
        <ChangeDriveFolderDialog
          initialFolderPath={
            connection?.folderPath && connection.folderPath !== "—"
              ? connection.folderPath
              : ""
          }
          description={CHANGE_FOLDER_DESCRIPTION}
          errorMessage={folderDialogError}
          isPending={connectDriveMutation.isPending}
          onClose={() => {
            if (!connectDriveMutation.isPending) {
              setIsChangeFolderOpen(false);
              setFolderDialogError(null);
            }
          }}
          onSaved={handleFolderSaved}
        />
      ) : null}

      {isDisconnectOpen ? (
        <DisconnectDriveDialog
          isPending={disconnectDriveMutation.isPending}
          errorMessage={disconnectError}
          onClose={closeDisconnectDialog}
          onConfirm={handleDisconnectConfirm}
        />
      ) : null}

      {deleteTarget ? (
        <DeleteRecordingDialog
          key={deleteTarget.id}
          recordingName={deleteTarget.sessionName}
          isPending={deleteRecordingMutation.isPending}
          errorMessage={deleteError}
          onClose={closeDeleteDialog}
          onConfirm={confirmDeleteRecording}
        />
      ) : null}

      {detailTargetId ? (
        <RecordingDetailDialog
          key={detailTargetId}
          organizationId={organizationId}
          recordingId={detailTargetId}
          timeZone={timeZone}
          onClose={() => setDetailTargetId(null)}
        />
      ) : null}
    </div>
  );
}
