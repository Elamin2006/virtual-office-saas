import { formatMinutesAsDuration } from "@/features/attendance/data/attendance-mock";

interface AttendanceProgressBarProps {
  value: number;
  max: number;
  label: string;
}

export function AttendanceProgressBar({
  value,
  max,
  label,
}: AttendanceProgressBarProps) {
  const safeMax = max > 0 ? max : 0;
  const clamped = safeMax > 0 ? Math.min(Math.max(value, 0), safeMax) : 0;
  const percent = safeMax > 0 ? Math.round((clamped / safeMax) * 100) : 0;

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      aria-valuetext={`${formatMinutesAsDuration(clamped)} of ${formatMinutesAsDuration(safeMax)}`}
      className="h-1.5 w-full max-w-[132px] overflow-hidden rounded-full bg-[#DDE3F2]"
    >
      <div
        className="h-full rounded-full bg-[linear-gradient(90deg,#9360FF_0%,#15CDF3_100%)]"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
