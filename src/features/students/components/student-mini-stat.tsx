import { cn } from "@/lib/utils";

type StudentMiniStatTone = "default" | "green" | "amber";

interface StudentMiniStatProps {
  value: string;
  label: string;
  tone?: StudentMiniStatTone;
}

export function StudentMiniStat({ value, label, tone = "default" }: StudentMiniStatProps) {
  return (
    <div className="min-w-0 text-center">
      <p className={cn("text-xl font-semibold tabular-nums", tone === "green" ? "text-emerald-700" : tone === "amber" ? "text-amber-700" : "text-foreground")}>{value}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
