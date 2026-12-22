"use client";

import { useState } from "react";

import { NewRoomDialog } from "@/features/rooms/components/new-room-dialog";
import { RoomCard } from "@/features/rooms/components/room-card";
import { RoomRulesDialog } from "@/features/rooms/components/room-rules-dialog";
import { RoomsPageHeader } from "@/features/rooms/components/rooms-page-header";
import {
  ROOMS_DEMO_ROOMS,
  createDefaultRoomRules,
  getNextRoomIllustrationTone,
  type RoomDraft,
  type RoomItem,
  type RoomRules,
} from "@/features/rooms/data/rooms-mock";

const PRIVACY_ACCESS: Record<RoomDraft["privacy"], RoomItem["access"]> = {
  public: "public",
  private: "private",
  members: "members",
};

function createInitialRooms(): RoomItem[] {
  return ROOMS_DEMO_ROOMS.map((room) => ({
    ...room,
    occupants: [...room.occupants],
    rules: { ...room.rules },
  }));
}

/**
 * Isolated demo experience. Room data and access changes stay local to the
 * browser and never call the rooms API.
 */
export function RoomsDemoPage() {
  const [rooms, setRooms] = useState<RoomItem[]>(createInitialRooms);
  const [rulesRoomId, setRulesRoomId] = useState<string | null>(null);
  const [isNewRoomOpen, setIsNewRoomOpen] = useState(false);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const rulesRoom = rooms.find((room) => room.id === rulesRoomId) ?? null;

  function openNewRoomDialog() {
    setDemoNotice(null);
    setIsNewRoomOpen(true);
  }

  function openRulesDialog(room: RoomItem) {
    setDemoNotice(null);
    setRulesRoomId(room.id);
  }

  function handleGoToRoom(room: RoomItem) {
    setDemoNotice(
      `Demo only: "${room.name}" was not joined. Entering rooms requires the live world server.`,
    );
  }

  function handleCreateRoom(values: RoomDraft) {
    setRooms((current) => {
      const nextRoom: RoomItem = {
        id: `local-${Date.now()}`,
        name: values.name,
        access: PRIVACY_ACCESS[values.privacy],
        illustrationTone: getNextRoomIllustrationTone(current.length),
        occupants: [],
        rules: createDefaultRoomRules({
          isPrivate: values.privacy === "private",
        }),
      };

      return [...current, nextRoom];
    });

    setIsNewRoomOpen(false);

    setDemoNotice(
      `Demo only: "${values.name}" was added locally. Nothing was saved to the server.`,
    );
  }

  function handleSaveRules(rules: RoomRules) {
    if (!rulesRoom) {
      return;
    }

    const roomId = rulesRoom.id;
    const roomName = rulesRoom.name;

    setRooms((current) =>
      current.map((room) =>
        room.id === roomId ? { ...room, rules: { ...rules } } : room,
      ),
    );

    setRulesRoomId(null);

    setDemoNotice(
      `Demo only: access rules for "${roomName}" were saved locally. The server enforces real room access.`,
    );
  }

  return (
    <div className="flex w-full flex-col gap-8">
      <RoomsPageHeader onCreateRoom={openNewRoomDialog} />

      <p
        role="note"
        className="body-xs-regular rounded-lg border border-amber-500/30 bg-amber-500/5 px-3.5 py-2.5 text-muted-foreground"
      >
        Demo preview — rooms, occupants, and access rules in this session are
        static mock data. No server changes are made.
      </p>

      {demoNotice ? (
        <p
          role="status"
          className="body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
        >
          {demoNotice}
        </p>
      ) : null}

      <section aria-label="Rooms">
        {rooms.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center">
            <p className="body-md-medium font-semibold text-foreground">
              No rooms yet
            </p>

            <p className="body-sm-regular mt-1 text-muted-foreground">
              Create a room to make it available in this workspace.
            </p>
          </div>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {rooms.map((room) => (
              <li key={room.id} className="min-w-0">
                <RoomCard
                  room={room}
                  onGoToRoom={handleGoToRoom}
                  onOpenRules={openRulesDialog}
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      {rulesRoom ? (
        <RoomRulesDialog
          roomName={rulesRoom.name}
          initialRules={rulesRoom.rules}
          onClose={() => setRulesRoomId(null)}
          onSave={handleSaveRules}
        />
      ) : null}

      {isNewRoomOpen ? (
        <NewRoomDialog
          onClose={() => setIsNewRoomOpen(false)}
          onCreated={handleCreateRoom}
        />
      ) : null}
    </div>
  );
}
