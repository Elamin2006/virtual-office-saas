import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type FeatureCardIconTone = "blue" | "emerald";

interface FeatureCardHeaderProps {
  icon: LucideIcon;
  title: string;
  description: string;
  tone?: FeatureCardIconTone;
  className?: string;
}

const ICON_TONE_CLASSES: Record<FeatureCardIconTone, string> = {
  blue: "bg-blue-50 text-blue-600",
  emerald: "bg-emerald-50 text-emerald-600",
};

export function FeatureCardHeader({
  icon: Icon,
  title,
  description,
  tone = "blue",
  className,
}: FeatureCardHeaderProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-lg",
            ICON_TONE_CLASSES[tone],
          )}
        >
          <Icon
            aria-hidden="true"
            className="size-[18px]"
            strokeWidth={1.9}
          />
        </span>

        <h3 className="min-w-0 text-base font-semibold leading-6 text-slate-950">
          {title}
        </h3>
      </div>

      <p className="mt-3 text-[13px] leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
}
