"use client";

import { useId } from "react";

import type { ReportPunctualityPoint } from "@/features/reports/data/reports-mock";

const CHART_CONFIG = {
  width: 500,
  height: 210,
  left: 5,
  right: 495,
  top: 8,
  bottom: 196,
  gridLineCount: 5,
  gridLineColor: "#DDE3EC",
  lineColor: "#6E9DEE",
  startPointColor: "#3B9BFF",
} as const;

const PLOT_HEIGHT = CHART_CONFIG.bottom - CHART_CONFIG.top;
const PLOT_WIDTH = CHART_CONFIG.right - CHART_CONFIG.left;

interface ReportsPunctualityChartProps {
  points: readonly ReportPunctualityPoint[];
  axisMinPercent: number;
  axisMaxPercent: number;
}

interface ChartCoordinate {
  label: string;
  value: number;
  x: number;
  y: number;
}

function getSafeValue(value: number): number {
  return Number.isFinite(value) ? value : 0;
}

function getSafeAxisRange(min: number, max: number) {
  const safeMin = getSafeValue(min);
  const safeMax = getSafeValue(max);

  if (safeMax <= safeMin) {
    return {
      min: safeMin,
      max: safeMin + 1,
    };
  }

  return {
    min: safeMin,
    max: safeMax,
  };
}

function getX(index: number, count: number): number {
  if (count <= 1) {
    return CHART_CONFIG.width / 2;
  }

  return CHART_CONFIG.left + (index / (count - 1)) * PLOT_WIDTH;
}

function getY(value: number, min: number, max: number): number {
  const safeValue = getSafeValue(value);
  const clamped = Math.min(Math.max(safeValue, min), max);
  const ratio = (clamped - min) / (max - min);

  return CHART_CONFIG.top + (1 - ratio) * PLOT_HEIGHT;
}

function createLinePath(coordinates: ChartCoordinate[]): string {
  return coordinates
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`,
    )
    .join(" ");
}

function createAreaPath(
  coordinates: ChartCoordinate[],
  linePath: string,
): string {
  const first = coordinates[0];
  const last = coordinates[coordinates.length - 1];

  if (!first || !last || coordinates.length < 2) {
    return "";
  }

  return [
    linePath,
    `L ${last.x.toFixed(2)} ${CHART_CONFIG.bottom}`,
    `L ${first.x.toFixed(2)} ${CHART_CONFIG.bottom}`,
    "Z",
  ].join(" ");
}

export function ReportsPunctualityChart({
  points,
  axisMinPercent,
  axisMaxPercent,
}: ReportsPunctualityChartProps) {
  const gradientId = `reports-punctuality-gradient-${useId().replace(/:/g, "")}`;

  const { min, max } = getSafeAxisRange(axisMinPercent, axisMaxPercent);

  const coordinates: ChartCoordinate[] = points.map((point, index) => {
    const value = getSafeValue(point.punctualityPercent);

    return {
      label: point.label,
      value,
      x: getX(index, points.length),
      y: getY(value, min, max),
    };
  });

  const linePath = createLinePath(coordinates);

  const areaPath = createAreaPath(coordinates, linePath);

  const summary = coordinates
    .map((point) => `${point.label}: ${point.value}%`)
    .join("; ");

  return (
    <section
      aria-labelledby="reports-punctuality-chart-title"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <h2
          id="reports-punctuality-chart-title"
          className="text-body-md font-semibold tracking-tight text-foreground"
        >
          Punctuality trend
        </h2>

        <span
          aria-hidden="true"
          className="body-xs-medium shrink-0 text-[#2F8BFF]"
        >
          %
        </span>
      </div>

      <svg
        viewBox={`0 0 ${CHART_CONFIG.width} ${CHART_CONFIG.height}`}
        role="img"
        aria-label={`Punctuality trend in percent. ${summary}.`}
        className="mt-5 h-auto w-full"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9CBEEA" stopOpacity={0.9} />

            <stop offset="100%" stopColor="#DCE7F5" stopOpacity={0.55} />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {Array.from({ length: CHART_CONFIG.gridLineCount }, (_, index) => {
          const y =
            CHART_CONFIG.top +
            (PLOT_HEIGHT / (CHART_CONFIG.gridLineCount - 1)) * index;

          return (
            <line
              key={index}
              x1={0}
              y1={y}
              x2={CHART_CONFIG.width}
              y2={y}
              stroke={CHART_CONFIG.gridLineColor}
              strokeWidth={1}
            />
          );
        })}

        {/* Area gradient */}
        {areaPath && <path d={areaPath} fill={`url(#${gradientId})`} />}

        {/* Trend line */}
        {coordinates.length > 1 && (
          <path
            d={linePath}
            fill="none"
            stroke={CHART_CONFIG.lineColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Data points */}
        {coordinates.map((point, index) => (
          <g key={`${point.label}-${index}`}>
            {index === 0 && (
              <circle
                cx={point.x}
                cy={point.y}
                r={4}
                fill={CHART_CONFIG.startPointColor}
                stroke="#FFFFFF"
                strokeWidth={1.5}
              />
            )}

            <circle cx={point.x} cy={point.y} r={10} fill="transparent">
              <title>{`${point.label}: ${point.value}% punctuality`}</title>
            </circle>
          </g>
        ))}
      </svg>

      {/* Accessible chart data */}
      <ul className="sr-only">
        {coordinates.map((point, index) => (
          <li key={`${point.label}-${index}`}>
            {point.label}: {point.value}% punctuality
          </li>
        ))}
      </ul>
    </section>
  );
}
