import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  variant?: "default" | "primary" | "warning" | "danger";
}

function StatCard({
  title,
  value,
  description,
  variant = "default",
}: StatCardProps) {
  const primary = variant === "primary";

  return (
    <article
      className={cn(
        "flex min-h-32 flex-col justify-between rounded-2xl p-4 sm:p-5",
        primary
          ? "bg-linear-to-r from-cyan-500 via-blue-500 to-violet-500 text-white"
          : "border border-border bg-card text-foreground",
      )}
    >
      <p
        className={cn(
          "text-sm",
          primary ? "text-white/90" : "text-muted-foreground",
          variant === "warning" && "text-amber-700",
          variant === "danger" && "text-red-600",
        )}
      >
        {title}
      </p>

      <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>

      <p
        className={cn(
          "mt-2 text-xs sm:text-sm",
          primary ? "text-white/90" : "text-muted-foreground",
          variant === "warning" && "text-amber-700",
          variant === "danger" && "text-red-600",
        )}
      >
        {description}
      </p>
    </article>
  );
}

export function OverviewStats() {
  return (
    <section
      aria-label="Attendance summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      <div className="xl:col-span-2">
        <StatCard
          title="Present now"
          value="11"
          description="of 14 expected"
          variant="primary"
        />
      </div>

      <StatCard title="On time" value="6" description="▲ 6%" />

      <StatCard title="Late" value="4" description="▲ 1" variant="warning" />

      <StatCard
        title="Absent"
        value="1"
        description="Final after window"
        variant="danger"
      />

      <StatCard
        title="Pending review"
        value="1"
        description="Needs a decision"
      />
    </section>
  );
}
