import { cn } from "@/lib/utils";

export function StudentAttendanceProgress({ value }: { value: number }) {
  const color = value >= 80 ? "bg-emerald-700" : "bg-red-600";

  return (
    <div className="flex min-w-[112px] items-center gap-2">
      <span className={cn("w-9 text-right text-xs font-medium tabular-nums", value < 80 ? "text-red-700" : "text-foreground")}>{value}%</span>
      <span className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
        <span className={cn("block h-full rounded-full", color)} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </span>
    </div>
  );
}
