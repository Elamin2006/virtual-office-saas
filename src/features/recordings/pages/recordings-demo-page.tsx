"use client";

import { useState } from "react";

import { ChangeDriveFolderDialog } from "@/features/recordings/components/change-drive-folder-dialog";
import { DisconnectDriveDialog } from "@/features/recordings/components/disconnect-drive-dialog";
import { DriveConnectionCard } from "@/features/recordings/components/drive-connection-card";
import { RecordingsPageHeader } from "@/features/recordings/components/recordings-page-header";
import { RecordingsTable } from "@/features/recordings/components/recordings-table";
import {
  RECORDINGS_DEMO_DRIVE_CONNECTION,
  RECORDINGS_DEMO_ROWS,
  type DriveConnectionState,
  type RecordingRow,
} from "@/features/recordings/data/recordings-mock";

export function RecordingsDemoPage() {
  const [connection, setConnection] = useState<DriveConnectionState>(
    RECORDINGS_DEMO_DRIVE_CONNECTION,
  );

  const [rows, setRows] = useState<RecordingRow[]>(() => [
    ...RECORDINGS_DEMO_ROWS,
  ]);

  const [isChangeFolderOpen, setIsChangeFolderOpen] = useState(false);
  const [isDisconnectOpen, setIsDisconnectOpen] = useState(false);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const isDriveConnected = connection.status === "connected";

  function openChangeFolderDialog() {
    setDemoNotice(null);
    setIsChangeFolderOpen(true);
  }

  function handleFolderSaved(folderPath: string) {
    setConnection((current) => ({ ...current, folderPath }));
    setIsChangeFolderOpen(false);

    setDemoNotice(
      "Demo only: the destination folder changed locally. No Google Drive folder was changed.",
    );
  }

  function openDisconnectDialog() {
    setDemoNotice(null);
    setIsDisconnectOpen(true);
  }

  function handleDisconnectConfirm() {
    setConnection((current) => ({ ...current, status: "disconnected" }));
    setIsDisconnectOpen(false);

    setDemoNotice(
      "Demo only: Google Drive is disconnected locally. No OAuth grant was revoked.",
    );
  }

  function handleReconnect() {
    setConnection((current) => ({ ...current, status: "connected" }));

    setDemoNotice(
      "Demo only: Google Drive is reconnected locally. No OAuth flow was started.",
    );
  }

  function handleOpenInDrive(row: RecordingRow) {
    setDemoNotice(
      `Demo only: "${row.sessionName}" was not opened in Google Drive. No Drive account is connected.`,
    );
  }

  function handleRetryUpload(row: RecordingRow) {
    if (!isDriveConnected) {
      setDemoNotice(
        `Reconnect Google Drive before retrying "${row.sessionName}". Demo only — no upload was queued.`,
      );

      return;
    }

    setRows((current) =>
      current.map((item) =>
        item.id === row.id
          ? {
              ...item,
              status: "retrying",
              progressPercent: 8,
              retryNote: "Attempt 1 of 5, next in 30s",
              errorMessage: undefined,
            }
          : item,
      ),
    );

    setDemoNotice(
      `Demo only: retrying "${row.sessionName}" was simulated locally. No upload was queued.`,
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <RecordingsPageHeader
        title="Recordings"
        description="Finished recordings upload to Google Drive automatically."
      />

      <p
        role="note"
        className="body-xs-regular rounded-lg border border-amber-500/30 bg-amber-500/5 px-3.5 py-2.5 text-muted-foreground"
      >
        Demo preview — Drive connection and recording rows are static mock data.
        No server changes are made.
      </p>

      {demoNotice ? (
        <p
          role="status"
          className="body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
        >
          {demoNotice}
        </p>
      ) : null}

      <DriveConnectionCard
        connection={connection}
        onChangeFolder={openChangeFolderDialog}
        onDisconnect={openDisconnectDialog}
        onReconnect={handleReconnect}
      />

      <section
        aria-label="Recording upload history"
        className="rounded-2xl border border-border bg-card p-4 sm:p-6"
      >
        <RecordingsTable
          rows={rows}
          onOpenInDrive={handleOpenInDrive}
          onRetryUpload={handleRetryUpload}
        />
      </section>

      {isChangeFolderOpen ? (
        <ChangeDriveFolderDialog
          initialFolderPath={connection.folderPath}
          onClose={() => setIsChangeFolderOpen(false)}
          onSaved={handleFolderSaved}
        />
      ) : null}

      {isDisconnectOpen ? (
        <DisconnectDriveDialog
          onClose={() => setIsDisconnectOpen(false)}
          onConfirm={handleDisconnectConfirm}
        />
      ) : null}
    </div>
  );
}
