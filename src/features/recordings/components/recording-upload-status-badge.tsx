import {
  RECORDING_UPLOAD_STATUS_META,
  type RecordingUploadStatus,
} from "@/features/recordings/data/recordings-mock";
import { cn } from "@/lib/utils";

interface RecordingUploadStatusBadgeProps {
  status: RecordingUploadStatus;
  className?: string;
}

export function RecordingUploadStatusBadge({
  status,
  className,
}: RecordingUploadStatusBadgeProps) {
  const meta = RECORDING_UPLOAD_STATUS_META[status];

  return (
    <span
      className={cn(
        "body-xs-medium inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 whitespace-nowrap",
        meta.badgeClassName,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", meta.dotClassName)}
      />

      {meta.label}
    </span>
  );
}
