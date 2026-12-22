"use client";

import {
  Globe,
  Hand,
  Mic,
  MicOff,
  Monitor,
  MonitorOff,
  Shield,
  Video,
} from "lucide-react";
import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import type { DashboardRecording } from "@/features/dashboard/api/dashboard-api";
import { useStartRecording, useStopRecording } from "@/features/recordings/hooks/use-recordings";
import { getRecordingsErrorMessage } from "@/features/recordings/lib/recordings-display";
import type { WorkspaceRoom } from "@/features/workspaces/api/workspaces-api";
import {
  useHostMuteMutation,
  useHostScreenShareMutation,
  useLowerMeetingHandsMutation,
  useMediaTokenMutation,
  useMeetingHandMutation,
  useWorldTokenMutation,
} from "@/features/virtual-office/hooks/use-meeting-actions";
import {
  formatMeetingExpiry,
  formatMeetingSources,
  getMeetingErrorMessage,
} from "@/features/virtual-office/lib/meeting-display";
import { cn } from "@/lib/utils";

const OPEN_AREA_VALUE = "__open_area__";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const ACTION_BUTTON_CLASSES = cn(
  "body-xs-medium inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-60",
  FOCUS_RING_CLASSES,
);

const PRIMARY_ACTION_BUTTON_CLASSES = cn(
  "body-xs-medium inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[var(--action-primary-default)] px-3 text-white transition-colors hover:opacity-90 disabled:pointer-events-none disabled:opacity-60",
  FOCUS_RING_CLASSES,
);

interface MeetingPanelProps {
  organizationId: string;
  workspaceId: string;
  rooms: readonly WorkspaceRoom[];
  canHostMeetings: boolean;
  canRecord: boolean;
  timeZone: string | null;
}

export function MeetingPanel({
  organizationId,
  workspaceId,
  rooms,
  canHostMeetings,
  canRecord,
  timeZone,
}: MeetingPanelProps) {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [activeRecording, setActiveRecording] =
    useState<DashboardRecording | null>(null);
  const [notice, setNotice] = useState("");

  const worldTokenMutation = useWorldTokenMutation(
    organizationId,
    workspaceId,
  );
  const mediaTokenMutation = useMediaTokenMutation(
    organizationId,
    workspaceId,
  );
  const handMutation = useMeetingHandMutation(organizationId, workspaceId);
  const hostMuteMutation = useHostMuteMutation(organizationId, workspaceId);
  const hostScreenShareMutation = useHostScreenShareMutation(
    organizationId,
    workspaceId,
  );
  const lowerHandsMutation = useLowerMeetingHandsMutation(
    organizationId,
    workspaceId,
  );
  const startRecordingMutation = useStartRecording(organizationId);
  const stopRecordingMutation = useStopRecording(organizationId);

  const effectiveRoomId =
    selectedRoomId && rooms.some((room) => room.id === selectedRoomId)
      ? selectedRoomId
      : null;
  const selectedRoom =
    rooms.find((room) => room.id === effectiveRoomId) ?? null;
  const targetLabel = selectedRoom?.name?.trim() || "Open area";

  function resetFeedback() {
    setNotice("");
    worldTokenMutation.reset();
    mediaTokenMutation.reset();
    handMutation.reset();
    hostMuteMutation.reset();
    hostScreenShareMutation.reset();
    lowerHandsMutation.reset();
    startRecordingMutation.reset();
    stopRecordingMutation.reset();
  }

  function handleRoomChange(value: string | null) {
    const nextRoomId =
      !value || value === OPEN_AREA_VALUE ? null : value;

    setSelectedRoomId(nextRoomId);
    setIsHandRaised(false);
    setConsentConfirmed(false);
    resetFeedback();
  }

  async function handleGetWorldToken() {
    resetFeedback();

    try {
      await worldTokenMutation.mutateAsync();
      setNotice("World token issued.");
    } catch {
      // The mutation error is rendered below.
    }
  }

  async function handleGetMediaToken() {
    resetFeedback();

    try {
      await mediaTokenMutation.mutateAsync({ roomId: effectiveRoomId });
      setNotice("Media token issued.");
    } catch {
      // The mutation error is rendered below.
    }
  }

  async function handleToggleHand() {
    if (!effectiveRoomId) {
      return;
    }

    const nextRaised = !isHandRaised;
    resetFeedback();

    try {
      await handMutation.mutateAsync({
        roomId: effectiveRoomId,
        raised: nextRaised,
      });
      setIsHandRaised(nextRaised);
      setNotice(nextRaised ? "Hand raised." : "Hand lowered.");
    } catch {
      // The mutation error is rendered below.
    }
  }

  async function handleMuteAll(muted: boolean) {
    if (!effectiveRoomId) {
      return;
    }

    resetFeedback();

    try {
      await hostMuteMutation.mutateAsync({
        roomId: effectiveRoomId,
        muted,
      });
      setNotice(muted ? "Mute all requested." : "Unmute all requested.");
    } catch {
      // The mutation error is rendered below.
    }
  }

  async function handleScreenShare(allowed: boolean) {
    if (!effectiveRoomId) {
      return;
    }

    resetFeedback();

    try {
      await hostScreenShareMutation.mutateAsync({
        roomId: effectiveRoomId,
        allowed,
      });
      setNotice(
        allowed
          ? "Screen sharing allowed for the room."
          : "Screen sharing stopped for the room.",
      );
    } catch {
      // The mutation error is rendered below.
    }
  }

  async function handleLowerAllHands() {
    if (!effectiveRoomId) {
      return;
    }

    resetFeedback();

    try {
      await lowerHandsMutation.mutateAsync({ roomId: effectiveRoomId });
      setNotice("Lower all hands requested.");
    } catch {
      // The mutation error is rendered below.
    }
  }

  async function handleStartRecording() {
    if (
      !effectiveRoomId ||
      !selectedRoom ||
      !selectedRoom.recording_allowed ||
      !consentConfirmed
    ) {
      return;
    }

    resetFeedback();

    try {
      const recording = await startRecordingMutation.mutateAsync({
        workspaceId,
        roomId: effectiveRoomId,
        consent: true,
      });

      setActiveRecording(recording);
      setConsentConfirmed(false);
      setNotice(
        `Recording started for ${
          recording.room_name.trim() || selectedRoom.name
        }.`,
      );
    } catch {
      // The mutation error is rendered below.
    }
  }

  async function handleStopRecording() {
    if (!activeRecording || activeRecording.status !== "recording") {
      return;
    }

    stopRecordingMutation.reset();

    try {
      await stopRecordingMutation.mutateAsync({
        recordingId: activeRecording.id,
      });
      setActiveRecording(null);
      setNotice(
        "Recording stopped. It will upload to Google Drive automatically.",
      );
    } catch {
      // The mutation error is rendered below.
    }
  }

  const worldToken = worldTokenMutation.data ?? null;
  const mediaToken = mediaTokenMutation.data ?? null;
  const hostState = hostMuteMutation.data ?? hostScreenShareMutation.data ?? null;
  const tokenError = worldTokenMutation.isError
    ? getMeetingErrorMessage(
        worldTokenMutation.error,
        "Could not request a world token. Try again.",
      )
    : mediaTokenMutation.isError
      ? getMeetingErrorMessage(
          mediaTokenMutation.error,
          "Could not request a media token. Try again.",
        )
      : null;
  const handError = handMutation.isError
    ? getMeetingErrorMessage(
        handMutation.error,
        "Could not update your hand state. Try again.",
      )
    : null;
  const hostError = hostMuteMutation.isError
    ? getMeetingErrorMessage(
        hostMuteMutation.error,
        "Could not update room mute state. Try again.",
      )
    : hostScreenShareMutation.isError
      ? getMeetingErrorMessage(
          hostScreenShareMutation.error,
          "Could not update screen sharing. Try again.",
        )
      : lowerHandsMutation.isError
        ? getMeetingErrorMessage(
            lowerHandsMutation.error,
            "Could not lower raised hands. Try again.",
          )
        : null;
  const recordingError = startRecordingMutation.isError
    ? getRecordingsErrorMessage(
        startRecordingMutation.error,
        "Could not start recording. Check that Google Drive is connected and try again.",
      )
    : stopRecordingMutation.isError
      ? getRecordingsErrorMessage(
          stopRecordingMutation.error,
          "Could not stop the recording. Try again.",
        )
      : null;

  const worldTokenExpiry = worldToken
    ? formatMeetingExpiry(worldToken.expires_at, timeZone)
    : null;
  const mediaTokenExpiry = mediaToken
    ? formatMeetingExpiry(mediaToken.expires_at, timeZone)
    : null;

  return (
    <section
      aria-labelledby="meeting-panel-heading"
      className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5"
    >
      <p role="status" aria-live="polite" className="sr-only">
        {notice}
      </p>

      <div className="flex items-start gap-2">
        <Shield
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
        />

        <div className="min-w-0">
          <h2
            id="meeting-panel-heading"
            className="body-md-medium font-semibold text-foreground"
          >
            Meeting &amp; media
          </h2>
          <p className="body-xs-regular mt-1 text-muted-foreground">
            Short-lived world and media tokens and room meeting controls from
            the API.
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        <label
          htmlFor="meeting-target-room"
          className="body-xs-medium block text-muted-foreground"
        >
          Meeting target
        </label>

        <Select
          value={effectiveRoomId ?? OPEN_AREA_VALUE}
          onValueChange={handleRoomChange}
        >
          <SelectTrigger id="meeting-target-room" className="w-full">
            <span className="truncate">{targetLabel}</span>
          </SelectTrigger>

          <SelectContent>
            <SelectItem value={OPEN_AREA_VALUE}>Open area</SelectItem>
            {rooms.map((room) => (
              <SelectItem key={room.id} value={room.id}>
                {room.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {rooms.length === 0 ? (
          <p className="body-xs-regular text-muted-foreground">
            This workspace has no rooms, so hand raise and host controls are
            unavailable.
          </p>
        ) : null}
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => void handleGetWorldToken()}
          disabled={worldTokenMutation.isPending}
          aria-busy={worldTokenMutation.isPending}
          className={ACTION_BUTTON_CLASSES}
        >
          <Globe aria-hidden="true" className="size-3.5" />
          {worldTokenMutation.isPending ? "Requesting…" : "Get world token"}
        </button>

        <button
          type="button"
          onClick={() => void handleGetMediaToken()}
          disabled={mediaTokenMutation.isPending}
          aria-busy={mediaTokenMutation.isPending}
          className={PRIMARY_ACTION_BUTTON_CLASSES}
        >
          <Video aria-hidden="true" className="size-3.5" />
          {mediaTokenMutation.isPending ? "Requesting…" : "Get media token"}
        </button>
      </div>

      {tokenError ? (
        <p
          role="alert"
          className="body-xs-regular mt-3 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-destructive"
        >
          {tokenError}
        </p>
      ) : null}

      {worldToken ? (
        <div className="mt-3 rounded-xl border border-border bg-muted/40 px-3 py-2.5">
          <p className="body-xs-medium text-foreground">
            World token issued
            {worldTokenExpiry ? ` · expires ${worldTokenExpiry}` : ""}
          </p>

          <p className="body-xs-regular mt-1 break-all text-muted-foreground">
            URL: {worldToken.url || "—"}
          </p>

          <p className="body-xs-regular mt-1 text-muted-foreground">
            Single-use token, valid for about 120 seconds. The world-server
            transport is not connected in this build, so the token is not
            consumed.
          </p>
        </div>
      ) : null}

      {mediaToken ? (
        <div className="mt-3 rounded-xl border border-border bg-muted/40 px-3 py-2.5">
          <p className="body-xs-medium text-foreground">
            Media token issued
            {mediaTokenExpiry ? ` · expires ${mediaTokenExpiry}` : ""}
          </p>

          <p className="body-xs-regular mt-1 text-muted-foreground">
            Room: {mediaToken.room || targetLabel}
          </p>

          <p className="body-xs-regular mt-1 text-muted-foreground">
            Host: {mediaToken.host ? "Yes" : "No"} · Sources:{" "}
            {formatMeetingSources(mediaToken.sources)}
          </p>

          <p className="body-xs-regular mt-1 break-all text-muted-foreground">
            URL: {mediaToken.url || "—"}
          </p>

          <p className="body-xs-regular mt-1 text-muted-foreground">
            LiveKit media transport is not connected in this build; no audio or
            video is joined.
          </p>
        </div>
      ) : null}

      <div className="mt-4 border-t border-border pt-4">
        <h3 className="body-sm-medium font-semibold text-foreground">
          Your meeting controls
        </h3>

        <button
          type="button"
          onClick={() => void handleToggleHand()}
          disabled={!effectiveRoomId || handMutation.isPending}
          aria-pressed={isHandRaised}
          aria-busy={handMutation.isPending}
          title={
            effectiveRoomId
              ? isHandRaised
                ? "Lower your hand"
                : "Raise your hand"
              : "Select a room to raise your hand"
          }
          className={cn(
            "mt-2",
            isHandRaised
              ? PRIMARY_ACTION_BUTTON_CLASSES
              : ACTION_BUTTON_CLASSES,
          )}
        >
          <Hand aria-hidden="true" className="size-3.5" />
          {handMutation.isPending
            ? "Updating…"
            : isHandRaised
              ? "Lower hand"
              : "Raise hand"}
        </button>

        <p className="body-xs-regular mt-2 text-muted-foreground">
          {effectiveRoomId
            ? "The hand action is sent for the selected room. The API does not return current hand state, so this reflects your last successful action in this browser."
            : "Select a room to raise or lower your hand."}
        </p>

        {handError ? (
          <p
            role="alert"
            className="body-xs-regular mt-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-destructive"
          >
            {handError}
          </p>
        ) : null}
      </div>

      {canHostMeetings ? (
        <div className="mt-4 border-t border-border pt-4">
          <h3 className="body-sm-medium font-semibold text-foreground">
            Host controls
          </h3>

          {effectiveRoomId ? (
            <>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void handleMuteAll(true)}
                  disabled={hostMuteMutation.isPending}
                  aria-busy={hostMuteMutation.isPending}
                  className={ACTION_BUTTON_CLASSES}
                >
                  <MicOff aria-hidden="true" className="size-3.5" />
                  Mute all
                </button>

                <button
                  type="button"
                  onClick={() => void handleMuteAll(false)}
                  disabled={hostMuteMutation.isPending}
                  className={ACTION_BUTTON_CLASSES}
                >
                  <Mic aria-hidden="true" className="size-3.5" />
                  Unmute all
                </button>

                <button
                  type="button"
                  onClick={() => void handleScreenShare(true)}
                  disabled={hostScreenShareMutation.isPending}
                  aria-busy={hostScreenShareMutation.isPending}
                  className={ACTION_BUTTON_CLASSES}
                >
                  <Monitor aria-hidden="true" className="size-3.5" />
                  Allow screen share
                </button>

                <button
                  type="button"
                  onClick={() => void handleScreenShare(false)}
                  disabled={hostScreenShareMutation.isPending}
                  className={ACTION_BUTTON_CLASSES}
                >
                  <MonitorOff aria-hidden="true" className="size-3.5" />
                  Stop screen share
                </button>

                <button
                  type="button"
                  onClick={() => void handleLowerAllHands()}
                  disabled={lowerHandsMutation.isPending}
                  aria-busy={lowerHandsMutation.isPending}
                  className={ACTION_BUTTON_CLASSES}
                >
                  <Hand aria-hidden="true" className="size-3.5" />
                  Lower all hands
                </button>
              </div>

              {hostState ? (
                <p className="body-xs-regular mt-2 text-muted-foreground">
                  Mute all: {hostState.mute_all ? "On" : "Off"} · Screen
                  sharing: {hostState.screen_share ? "Allowed" : "Stopped"}
                </p>
              ) : null}

              <p className="body-xs-regular mt-2 text-muted-foreground">
                These controls target the whole room. Per-participant controls
                require identities from the media or world server, which is not
                connected in this build.
              </p>
            </>
          ) : (
            <p className="body-xs-regular mt-2 text-muted-foreground">
              Select a room to use host controls.
            </p>
          )}

          {hostError ? (
            <p
              role="alert"
              className="body-xs-regular mt-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-destructive"
            >
              {hostError}
            </p>
          ) : null}
        </div>
      ) : null}

      {canRecord ? (
        <div className="mt-4 border-t border-border pt-4">
          <h3 className="body-sm-medium font-semibold text-foreground">
            Recording
          </h3>

          {activeRecording ? (
            <div className="mt-2 rounded-xl border border-border bg-muted/40 px-3 py-2.5">
              <p className="body-xs-medium text-foreground">
                Recording in progress:{" "}
                {activeRecording.room_name.trim() || "Selected room"}
              </p>
              <p className="body-xs-regular mt-1 text-muted-foreground">
                Stop recording to finalize it and upload it to Google Drive.
              </p>
              <button
                type="button"
                onClick={() => void handleStopRecording()}
                disabled={stopRecordingMutation.isPending}
                aria-busy={stopRecordingMutation.isPending}
                className="body-xs-medium mt-2 inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-destructive/40 bg-destructive/10 px-3 text-destructive transition-colors hover:bg-destructive/20 disabled:pointer-events-none disabled:opacity-60"
              >
                <Video aria-hidden="true" className="size-3.5" />
                {stopRecordingMutation.isPending
                  ? "Stopping…"
                  : "Stop recording"}
              </button>
            </div>
          ) : effectiveRoomId ? (
            selectedRoom && selectedRoom.recording_allowed === false ? (
              <p className="body-xs-regular mt-2 text-muted-foreground">
                Recording is disabled for this room.
              </p>
            ) : (
              <>
                <label className="body-xs-regular mt-2 flex items-start gap-2 text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={consentConfirmed}
                    onChange={(event) =>
                      setConsentConfirmed(event.target.checked)
                    }
                    className="mt-0.5 size-4 shrink-0 accent-[var(--action-primary-default)]"
                  />
                  <span>
                    I confirm participants were notified and consent to this
                    room being recorded.
                  </span>
                </label>

                <button
                  type="button"
                  onClick={() => void handleStartRecording()}
                  disabled={
                    !consentConfirmed || startRecordingMutation.isPending
                  }
                  aria-busy={startRecordingMutation.isPending}
                  className={cn(
                    "mt-2",
                    PRIMARY_ACTION_BUTTON_CLASSES,
                  )}
                >
                  <Video aria-hidden="true" className="size-3.5" />
                  {startRecordingMutation.isPending
                    ? "Starting…"
                    : "Start recording"}
                </button>

                <p className="body-xs-regular mt-2 text-muted-foreground">
                  Google Drive must be connected before a recording can start.
                  Start and stop requests are sent to the API; the browser does
                  not capture media itself.
                </p>
              </>
            )
          ) : (
            <p className="body-xs-regular mt-2 text-muted-foreground">
              Select a room to start recording.
            </p>
          )}

          {recordingError ? (
            <p
              role="alert"
              className="body-xs-regular mt-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-destructive"
            >
              {recordingError}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
