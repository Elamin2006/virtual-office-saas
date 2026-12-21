import { cn } from "@/lib/utils";

interface MarketingSectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  headingId?: string;
  align?: "start" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function MarketingSectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  align = "start",
  tone = "light",
  className,
}: MarketingSectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-start",
        className,
      )}
    >
      
      <h2
        id={headingId}
        className={cn(
          "text-heading-32 font-bold tracking-tight sm:text-heading-40 lg:text-heading-48",
          eyebrow && "mt-3",
          isDark ? "text-white" : "text-slate-950",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "body-md-regular mt-4",
            isDark ? "text-slate-300" : "text-slate-600",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
