import type { ReportHoursPoint } from "@/features/reports/data/reports-mock";


const GRID_LINE_COLOR = "#DDE3EC";
const SCHEDULED_BAR_COLOR = "#2F8BFF";
const VERIFIED_BAR_COLOR = "#0F2B5B";

const VIEWBOX_WIDTH = 500;
const VIEWBOX_HEIGHT = 210;
const CHART_TOP = 8;
const CHART_BOTTOM = 196;
const PLOT_HEIGHT = CHART_BOTTOM - CHART_TOP;
const GRID_LINE_COUNT = 5;
const BAR_WIDTH = 16;
const BAR_GAP = 6;

interface ReportsHoursChartProps {
  points: readonly ReportHoursPoint[];
  axisMaxHours: number;
}

export function ReportsHoursChart({
  points,
  axisMaxHours,
}: ReportsHoursChartProps) {
  const safeMax = axisMaxHours > 0 ? axisMaxHours : 1;
  const groupWidth = VIEWBOX_WIDTH / Math.max(points.length, 1);

  function getBarHeight(value: number): number {
    const clamped = Math.min(Math.max(value, 0), safeMax);

    return (clamped / safeMax) * PLOT_HEIGHT;
  }

  const summary = points
    .map(
      (point) =>
        `${point.label}: ${point.scheduledHours}h scheduled, ${point.verifiedConnectedHours}h verified connected`,
    )
    .join("; ");

  return (
    <section
      aria-labelledby="reports-hours-chart-title"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <h2
        id="reports-hours-chart-title"
        className="text-body-md font-semibold tracking-tight text-foreground"
      >
        Scheduled hours vs verified connected hours
      </h2>

      <svg
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        role="img"
        aria-label={`Scheduled hours compared with verified connected hours. ${summary}.`}
        className="mt-5 h-auto w-full"
      >
        {Array.from({ length: GRID_LINE_COUNT }, (_, index) => {
          const y =
            CHART_TOP + (PLOT_HEIGHT / (GRID_LINE_COUNT - 1)) * index;

          return (
            <line
              key={index}
              x1={0}
              y1={y}
              x2={VIEWBOX_WIDTH}
              y2={y}
              stroke={GRID_LINE_COLOR}
              strokeWidth={1}
            />
          );
        })}

        {points.map((point, index) => {
          const center = groupWidth * index + groupWidth / 2;
          const scheduledHeight = getBarHeight(point.scheduledHours);
          const verifiedHeight = getBarHeight(point.verifiedConnectedHours);
          const scheduledX = center - BAR_WIDTH - BAR_GAP / 2;
          const verifiedX = center + BAR_GAP / 2;

          return (
            <g key={point.label}>
              <rect
                x={scheduledX}
                y={CHART_BOTTOM - scheduledHeight}
                width={BAR_WIDTH}
                height={scheduledHeight}
                rx={2}
                fill={SCHEDULED_BAR_COLOR}
              >
                <title>{`${point.label}: ${point.scheduledHours}h scheduled`}</title>
              </rect>

              <rect
                x={verifiedX}
                y={CHART_BOTTOM - verifiedHeight}
                width={BAR_WIDTH}
                height={verifiedHeight}
                rx={2}
                fill={VERIFIED_BAR_COLOR}
              >
                <title>{`${point.label}: ${point.verifiedConnectedHours}h verified connected`}</title>
              </rect>
            </g>
          );
        })}
      </svg>

      <ul className="sr-only">
        {points.map((point) => (
          <li key={point.label}>
            {point.label}: {point.scheduledHours} scheduled hours,{" "}
            {point.verifiedConnectedHours} verified connected hours
          </li>
        ))}
      </ul>
    </section>
  );
}
