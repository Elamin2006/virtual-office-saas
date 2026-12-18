import { ScheduleEventCard } from "@/features/schedules/components/schedule-event-card";
import {
  SCHEDULE_GRID_HEIGHT,
  SCHEDULE_GRID_HOURS,
  SCHEDULE_ROW_HEIGHT,
  formatScheduleHourLabel,
  getScheduleEventLayout,
  type ScheduleDay,
  type ScheduleDayKey,
  type ScheduleEvent,
} from "@/features/schedules/data/schedule-mock";
import { cn } from "@/lib/utils";

interface ScheduleWeekGridProps {
  ariaLabel: string;
  days: readonly ScheduleDay[];
  events: readonly ScheduleEvent[];
  showGrace?: boolean;
  todayKey?: ScheduleDayKey;
}

export function ScheduleWeekGrid({
  ariaLabel,
  days,
  events,
  showGrace = false,
  todayKey,
}: ScheduleWeekGridProps) {
  return (
    <section
      aria-label={ariaLabel}
      className="overflow-hidden rounded-2xl border border-border bg-card"
    >
      <p className="sr-only">
        Demonstration schedule data. No live sessions, attendance, or presence
        information is shown.
      </p>

      <div className="overflow-x-auto">
        <div className="min-w-220">
          <div className="flex border-b border-border">
            <div aria-hidden="true" className="w-16 shrink-0" />

            <div className="grid flex-1 grid-cols-7">
              {days.map((day) => {
                const isToday = day.key === todayKey;

                return (
                  <div
                    key={day.key}
                    className={cn(
                      "flex items-center justify-center border-s border-border py-3 first:border-s-0",
                      isToday && "bg-muted/50",
                    )}
                  >
                    <span
                      className={cn(
                        "body-sm-medium",
                        isToday
                          ? "text-(--action-primary-default)"
                          : "text-foreground",
                      )}
                    >
                      {day.label} {day.date}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex pt-3 pb-3">
            <div
              aria-hidden="true"
              className="relative w-16 shrink-0"
              style={{ height: SCHEDULE_GRID_HEIGHT }}
            >
              {SCHEDULE_GRID_HOURS.map((hour, index) => (
                <span
                  key={hour}
                  className="body-xs-regular absolute inset-e-2 -translate-y-1/2 text-muted-foreground"
                  style={{ top: index * SCHEDULE_ROW_HEIGHT }}
                >
                  {formatScheduleHourLabel(hour)}
                </span>
              ))}
            </div>

            <div
              className="grid flex-1 grid-cols-7"
              style={{ height: SCHEDULE_GRID_HEIGHT }}
            >
              {days.map((day) => {
                const isToday = day.key === todayKey;

                const dayEvents = events.filter(
                  (event) => event.day === day.key,
                );

                return (
                  <div
                    key={day.key}
                    className={cn(
                      "relative border-s border-border first:border-s-0",
                      isToday && "bg-muted/50",
                    )}
                  >
                    {SCHEDULE_GRID_HOURS.map((hour, index) => (
                      <span
                        key={hour}
                        aria-hidden="true"
                        className="absolute inset-x-0 border-t border-border/60"
                        style={{ top: index * SCHEDULE_ROW_HEIGHT }}
                      />
                    ))}

                    {dayEvents.map((event) => {
                      const { top, height } = getScheduleEventLayout(
                        event.startMinute,
                        event.endMinute,
                      );

                      return (
                        <ScheduleEventCard
                          key={event.id}
                          event={event}
                          showGrace={showGrace}
                          top={top}
                          height={height}
                        />
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
