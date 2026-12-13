import * as React from "react";

import { cn } from "@/lib/utils";

type InputProps = React.ComponentProps<"input">;

function Input({ className, type, ...props }: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full min-w-0",
        "rounded-xl border border-input bg-background",
        "px-4 py-2 shadow-none",
        "font-sans text-body-sm text-foreground",
        "placeholder:text-muted-foreground",

        // Focus
        "outline-none transition-colors",
        "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30",

        // Disabled
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",

        // Validation
        "aria-invalid:border-destructive",
        "aria-invalid:ring-2 aria-invalid:ring-destructive/20",

        className,
      )}
      {...props}
    />
  );
}

export { Input };
export type { InputProps };
