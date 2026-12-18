"use client";

import { RoomIllustration } from "@/features/rooms/components/room-illustration";
import {
  ROOM_ACCESS_BADGES,
  type RoomItem,
} from "@/features/rooms/data/rooms-mock";
import { cn } from "@/lib/utils";

const CARD_ACTION_CLASSES =
  "body-md-regular inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-card px-5 text-muted-foreground transition-colors hover:border-slate-400 hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)] dark:border-border dark:text-foreground/80";

interface RoomCardProps {
  room: RoomItem;
  onGoToRoom: (room: RoomItem) => void;
  onOpenRules: (room: RoomItem) => void;
}

export function RoomCard({ room, onGoToRoom, onOpenRules }: RoomCardProps) {
  const titleId = `room-${room.id}-title`;
  const badge = ROOM_ACCESS_BADGES[room.access];
  const insideCount = room.occupants.length;
  const occupantNames = room.occupants
    .map((occupant) => occupant.name)
    .join(", ");

  return (
    <article
      aria-labelledby={titleId}
      className="overflow-hidden rounded-2xl border border-slate-300 bg-card dark:border-border"
    >
      <RoomIllustration tone={room.illustrationTone} />

      <div className="px-4 pt-7 pb-8">
        <h2
          id={titleId}
          className="body-md-medium font-semibold text-foreground"
        >
          {room.name}
        </h2>

        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-2">
          <span
            className={cn(
              "body-xs-medium inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 whitespace-nowrap",
              badge.pillClassName,
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 shrink-0 rounded-full",
                badge.dotClassName,
              )}
            />

            {badge.label}
          </span>

          <span className="body-xs-regular whitespace-nowrap text-muted-foreground">
            {insideCount} inside
          </span>

          {insideCount > 0 ? (
            <div
              role="img"
              aria-label={`Inside: ${occupantNames}`}
              className="flex items-center -space-x-2"
            >
              {room.occupants.map((occupant) => (
                <span
                  key={occupant.id}
                  aria-hidden="true"
                  title={occupant.name}
                  className={cn(
                    "inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] leading-none font-semibold text-white ring-2 ring-card",
                    occupant.avatarClassName,
                  )}
                >
                  {occupant.initials}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onGoToRoom(room)}
            aria-label={`go to room — ${room.name}`}
            className={CARD_ACTION_CLASSES}
          >
            go to room
          </button>

          <button
            type="button"
            onClick={() => onOpenRules(room)}
            aria-label={`Access rules for ${room.name}`}
            className={CARD_ACTION_CLASSES}
          >
            Access rules
          </button>
        </div>
      </div>
    </article>
  );
}
