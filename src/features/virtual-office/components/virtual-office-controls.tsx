"use client";

import {
  Hand,
  LogOut,
  Mic,
  MicOff,
  Monitor,
  Video,
  VideoOff,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS } from "@/lib/authorization/permissions";
import { cn } from "@/lib/utils";

const CONTROL_BUTTON_CLASSES =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-slate-800/90 text-slate-100 transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-11";

const ACTIVE_CONTROL_CLASSES = "bg-slate-100 text-slate-950 hover:bg-white";

const RECORDING_ACTIVE_CLASSES = "bg-red-500 text-white hover:bg-red-600";

export function VirtualOfficeControls() {
  const { hasPermission } = usePermissions();

  const canRecord = hasPermission(PERMISSIONS.SESSIONS_RECORD);

  const [isMicrophoneOn, setIsMicrophoneOn] = useState(true);

  const [isCameraOn, setIsCameraOn] = useState(true);

  const [isScreenSharing, setIsScreenSharing] = useState(false);

  const [isHandRaised, setIsHandRaised] = useState(false);

  const [isRecording, setIsRecording] = useState(false);

  return (
    <>
      {isRecording ? (
        <div
          role="status"
          className="absolute top-16 left-1/2 z-30 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-xl bg-slate-950/90 px-4 py-3 text-white shadow-lg backdrop-blur-md"
        >
          <p className="body-sm-medium">Recording preview (prototype only)</p>
          <p className="body-xs-regular mt-0.5 text-slate-300">
            No media is captured. A visible recording notice and participant
            consent are required before real recording can start.
          </p>
        </div>
      ) : null}

      <div
        aria-label="Office controls"
        role="toolbar"
        className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-2xl bg-slate-950/95 p-1.5 shadow-2xl backdrop-blur-md sm:bottom-5 sm:gap-2 sm:p-2"
      >
        <button
          type="button"
          disabled
          title="Leaving the office is not available in this static prototype."
          className="body-sm-medium inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-xl bg-red-500 px-3.5 text-white transition-colors hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-red-500 sm:h-11 sm:px-4"
        >
          <LogOut aria-hidden="true" className="size-4" />
          Leave
        </button>

        <ControlButton
          label={isCameraOn ? "Turn camera off" : "Turn camera on"}
          pressed={!isCameraOn}
          onClick={() => setIsCameraOn((current) => !current)}
        >
          {isCameraOn ? (
            <Video aria-hidden="true" className="size-4.5" />
          ) : (
            <VideoOff aria-hidden="true" className="size-4.5" />
          )}
        </ControlButton>

        <ControlButton
          label={isHandRaised ? "Lower hand" : "Raise hand"}
          pressed={isHandRaised}
          onClick={() => setIsHandRaised((current) => !current)}
        >
          <Hand aria-hidden="true" className="size-4.5" />
        </ControlButton>

        <ControlButton
          label={isScreenSharing ? "Stop sharing screen" : "Share screen"}
          pressed={isScreenSharing}
          onClick={() => setIsScreenSharing((current) => !current)}
        >
          <Monitor aria-hidden="true" className="size-4.5" />
        </ControlButton>

        {canRecord ? (
          <ControlButton
            label={
              isRecording
                ? "Stop recording (prototype demo)"
                : "Start recording (prototype demo)"
            }
            pressed={isRecording}
            activeClassName={RECORDING_ACTIVE_CLASSES}
            title="Recording is not connected in this static prototype."
            onClick={() => setIsRecording((current) => !current)}
          >
            <Video aria-hidden="true" className="size-4.5" />
          </ControlButton>
        ) : null}

        <ControlButton
          label={isMicrophoneOn ? "Mute microphone" : "Unmute microphone"}
          pressed={!isMicrophoneOn}
          onClick={() => setIsMicrophoneOn((current) => !current)}
        >
          {isMicrophoneOn ? (
            <Mic aria-hidden="true" className="size-4.5" />
          ) : (
            <MicOff aria-hidden="true" className="size-4.5" />
          )}
        </ControlButton>
      </div>
    </>
  );
}

interface ControlButtonProps {
  label: string;
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
  activeClassName?: string;
  title?: string;
}

function ControlButton({
  label,
  pressed,
  onClick,
  children,
  activeClassName = ACTIVE_CONTROL_CLASSES,
  title,
}: ControlButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      title={title}
      onClick={onClick}
      className={cn(
        CONTROL_BUTTON_CLASSES,
        pressed && activeClassName,
      )}
    >
      {children}
    </button>
  );
}
