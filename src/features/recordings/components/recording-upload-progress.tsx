interface RecordingUploadProgressProps {
  percent: number;
  label: string;
}

export function RecordingUploadProgress({
  percent,
  label,
}: RecordingUploadProgressProps) {
  const clamped = Math.min(Math.max(Math.round(percent), 0), 100);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      aria-valuetext={`${clamped}%`}
      className="h-1.5 w-full max-w-[140px] overflow-hidden rounded-full bg-[#DDE3F2]"
    >
      <div
        className="h-full rounded-full bg-[linear-gradient(90deg,#9360FF_0%,#15CDF3_100%)]"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
