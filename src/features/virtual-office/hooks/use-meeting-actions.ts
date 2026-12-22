"use client";

import { useMutation } from "@tanstack/react-query";

import {
  getMediaToken,
  getWorldToken,
  lowerMeetingHands,
  muteMeetingParticipants,
  setMeetingHand,
  setMeetingScreenShare,
  type MeetingHostState,
  type MeetingMediaToken,
  type MeetingWorldToken,
} from "@/features/virtual-office/api/meeting-api";

export function useWorldTokenMutation(
  organizationId: string,
  workspaceId: string,
) {
  return useMutation<MeetingWorldToken, Error, void>({
    mutationFn: () => getWorldToken(organizationId, workspaceId),
  });
}

export interface MediaTokenVariables {
  roomId: string | null;
}

export function useMediaTokenMutation(
  organizationId: string,
  workspaceId: string,
) {
  return useMutation<MeetingMediaToken, Error, MediaTokenVariables>({
    mutationFn: ({ roomId }) =>
      getMediaToken(organizationId, workspaceId, roomId),
  });
}

export interface MeetingHandVariables {
  roomId: string;
  raised: boolean;
}

export function useMeetingHandMutation(
  organizationId: string,
  workspaceId: string,
) {
  return useMutation<void, Error, MeetingHandVariables>({
    mutationFn: ({ roomId, raised }) =>
      setMeetingHand(organizationId, workspaceId, roomId, raised),
  });
}

export interface HostMuteVariables {
  roomId: string;
  muted: boolean;
  identity?: string | null;
}

export function useHostMuteMutation(
  organizationId: string,
  workspaceId: string,
) {
  return useMutation<MeetingHostState, Error, HostMuteVariables>({
    mutationFn: ({ roomId, muted, identity }) =>
      muteMeetingParticipants(organizationId, workspaceId, roomId, {
        muted,
        identity,
      }),
  });
}

export interface HostScreenShareVariables {
  roomId: string;
  allowed: boolean;
  identity?: string | null;
}

export function useHostScreenShareMutation(
  organizationId: string,
  workspaceId: string,
) {
  return useMutation<MeetingHostState, Error, HostScreenShareVariables>({
    mutationFn: ({ roomId, allowed, identity }) =>
      setMeetingScreenShare(organizationId, workspaceId, roomId, {
        allowed,
        identity,
      }),
  });
}

export interface LowerHandsVariables {
  roomId: string;
  identity?: string | null;
}

export function useLowerMeetingHandsMutation(
  organizationId: string,
  workspaceId: string,
) {
  return useMutation<void, Error, LowerHandsVariables>({
    mutationFn: ({ roomId, identity }) =>
      lowerMeetingHands(organizationId, workspaceId, roomId, { identity }),
  });
}
