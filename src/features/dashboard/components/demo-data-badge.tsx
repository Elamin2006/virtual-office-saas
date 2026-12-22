import { cn } from "@/lib/utils";

interface DemoDataBadgeProps {
  className?: string;
}

export function DemoDataBadge({ className }: DemoDataBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-800 dark:text-amber-200",
        className,
      )}
    >
      Demo data
    </span>
  );
}
