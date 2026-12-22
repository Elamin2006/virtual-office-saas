import {
  OverviewCard,
  OverviewCardHeader,
} from "@/features/overview/components/overview-card";

import { PUNCTUALITY_DATA } from "@/features/overview/data/overview-mock-data";

const LEGEND_ITEMS = [
  {
    label: "On time",
    color: "bg-blue-500",
  },
  {
    label: "Late",
    color: "bg-amber-700",
  },
  {
    label: "Absent",
    color: "bg-red-600",
  },
];

function ChartLegend() {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs">
      {LEGEND_ITEMS.map((item) => (
        <span key={item.label} className="flex items-center gap-2">
          <span className={`size-2.5 rounded-sm ${item.color}`} />
          {item.label}
        </span>
      ))}
    </div>
  );
}

export function PunctualityChart() {
  return (
    <OverviewCard className="min-h-85">
      <OverviewCardHeader
        title="Punctuality, last 14 days"
        isDemo
        action={<ChartLegend />}
      />

      <div
        role="img"
        aria-label="Stacked attendance chart for the last fourteen days"
        className="relative mt-6 h-52 w-full px-1 pb-1"
      >
        <div className="absolute inset-0 flex flex-col justify-between">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="border-t border-border" />
          ))}
        </div>

        <div className="relative z-10 grid h-full grid-cols-14 items-end gap-1.5 sm:gap-2">
          {PUNCTUALITY_DATA.map((day, index) => (
            <div
              key={index}
              className="flex h-full min-w-0 flex-col justify-end gap-0.5"
              title={`Day ${index + 1}: ${day.onTime}% on time, ${day.late}% late, ${day.absent}% absent`}
            >
              <div
                className="w-full rounded-t-[3px] bg-red-600"
                style={{ height: `${day.absent}%` }}
              />

              <div
                className="w-full bg-amber-700"
                style={{ height: `${day.late}%` }}
              />

              <div
                className="w-full rounded-b-[3px] bg-blue-500"
                style={{ height: `${day.onTime}%` }}
              />
            </div>
          ))}
        </div>
      </div>
    </OverviewCard>
  );
}
