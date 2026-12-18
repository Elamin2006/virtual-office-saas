import type { RoomIllustrationTone } from "@/features/rooms/data/rooms-mock";
import { cn } from "@/lib/utils";

interface TilePalette {
  top: string;
  left: string;
  right: string;
}

const ILLUSTRATION_BACKGROUNDS: Record<RoomIllustrationTone, string> = {
  blue: "bg-[#DAEAFF]",
  violet: "bg-[#EDE2FF]",
  rose: "bg-[#F9DDE2]",
  cyan: "bg-[#D4F4F9]",
  amber: "bg-[#FDF0DC]",
  emerald: "bg-[#D4EEE5]",
};

const TILE_PALETTES: Record<RoomIllustrationTone, TilePalette> = {
  blue: { top: "#6BACFF", left: "#96C4FF", right: "#AACFFF" },
  violet: { top: "#B88BFF", left: "#CCACFF", right: "#D6BCFF" },
  rose: { top: "#E9798B", left: "#EF9FAC", right: "#F2B2BC" },
  cyan: { top: "#56D4E9", left: "#86E0EF", right: "#9EE6F2" },
  amber: { top: "#F6C273", left: "#F9D49C", right: "#FADCAF" },
  emerald: { top: "#53BD9A", left: "#85D0B7", right: "#9DD9C5" },
};

// Tile centers in the 360 x 120 illustration space: staggered high/low tiles.
const TILE_CENTERS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 80, y: 80 },
  { x: 141, y: 58 },
  { x: 202, y: 80 },
  { x: 263, y: 58 },
];

const HALF_WIDTH = 25;
const HALF_HEIGHT = 10;
const TILE_DEPTH = 7;

interface RoomIllustrationProps {
  tone: RoomIllustrationTone;
  className?: string;
}

export function RoomIllustration({ tone, className }: RoomIllustrationProps) {
  const palette = TILE_PALETTES[tone];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex h-30 w-full items-center justify-center overflow-hidden",
        ILLUSTRATION_BACKGROUNDS[tone],
        className,
      )}
    >
      <svg
        viewBox="0 0 360 120"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
      >
        {TILE_CENTERS.map((center, index) => {
          const { x, y } = center;

          const topFace = [
            `M ${x} ${y - HALF_HEIGHT}`,
            `L ${x + HALF_WIDTH} ${y}`,
            `L ${x} ${y + HALF_HEIGHT}`,
            `L ${x - HALF_WIDTH} ${y}`,
            "Z",
          ].join(" ");

          const leftFace = [
            `M ${x - HALF_WIDTH} ${y}`,
            `L ${x} ${y + HALF_HEIGHT}`,
            `L ${x} ${y + HALF_HEIGHT + TILE_DEPTH}`,
            `L ${x - HALF_WIDTH} ${y + TILE_DEPTH}`,
            "Z",
          ].join(" ");

          const rightFace = [
            `M ${x} ${y + HALF_HEIGHT}`,
            `L ${x + HALF_WIDTH} ${y}`,
            `L ${x + HALF_WIDTH} ${y + TILE_DEPTH}`,
            `L ${x} ${y + HALF_HEIGHT + TILE_DEPTH}`,
            "Z",
          ].join(" ");

          return (
            <g key={index}>
              <path d={rightFace} fill={palette.right} />

              <path d={leftFace} fill={palette.left} />

              <path d={topFace} fill={palette.top} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
