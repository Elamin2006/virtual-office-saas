import {
  formatScheduleRange,
  type ScheduleEvent,
  type ScheduleEventTone,
} from "@/features/schedules/data/schedule-mock";
import { cn } from "@/lib/utils";

const EVENT_TONE_CLASSES: Record<ScheduleEventTone, string> = {
  violet: "bg-violet-500 text-white",
  blue: "bg-blue-500 text-white",
  teal: "bg-teal-700 text-white",
  pink: "bg-pink-500 text-white",
  amber: "bg-amber-500 text-white",
};

interface ScheduleEventCardProps {
  event: ScheduleEvent;
  showGrace: boolean;
  top: number;
  height: number;
}

export function ScheduleEventCard({
  event,
  showGrace,
  top,
  height,
}: ScheduleEventCardProps) {
  const rangeLabel = formatScheduleRange(event.startMinute, event.endMinute);

  if (event.isHoliday) {
    return (
      <div
        style={{ top, height }}
        aria-label={`${event.title}, ${rangeLabel}`}
        className="absolute inset-x-1 flex items-center justify-center overflow-hidden rounded-md border border-border bg-muted px-2 text-center"
      >
        <p className="body-xs-medium text-muted-foreground">{event.title}</p>
      </div>
    );
  }

  return (
    <article
      style={{ top, height }}
      aria-label={`${event.title}, ${rangeLabel}`}
      className={cn(
        "absolute inset-x-1 overflow-hidden rounded-md px-2 py-1.5 shadow-sm",
        EVENT_TONE_CLASSES[event.tone],
      )}
    >
      <p className="body-xs-medium truncate">{event.title}</p>

      <p className="body-xs-regular mt-0.5 truncate opacity-90">{rangeLabel}</p>

      {showGrace && typeof event.graceMinutes === "number" ? (
        <p className="body-xs-regular mt-0.5 truncate opacity-90">
          {event.graceMinutes} min grace
        </p>
      ) : null}
    </article>
  );
}
