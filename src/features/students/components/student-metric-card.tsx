import { cn } from "@/lib/utils";

interface StudentMetricCardProps {
  label: string;
  value: string;
  detail: string;
  featured?: boolean;
}

export function StudentMetricCard({ label, value, detail, featured = false }: StudentMetricCardProps) {
  return (
    <article className={cn(
      "rounded-2xl border border-border p-4",
      featured && "border-transparent bg-gradient-to-r from-slate-950 via-indigo-950 to-cyan-800 text-white",
      !featured && "bg-card",
    )}>
      <p className={cn("text-sm", featured ? "text-slate-300" : "text-muted-foreground")}>{label}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{value}</p>
      <p className={cn("mt-1 text-xs", featured ? "text-slate-300" : "text-emerald-700")}>{detail}</p>
    </article>
  );
}
