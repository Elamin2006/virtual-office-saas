"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/providers/theme-provider";
import { cn } from "@/lib/utils";

interface ThemeToggleButtonProps {
  className?: string;
  lightLabel?: string;
  darkLabel?: string;
}

export function ThemeToggleButton({
  className,
  lightLabel = "Switch to light mode",
  darkLabel = "Switch to dark mode",
}: ThemeToggleButtonProps) {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label={isDarkMode ? lightLabel : darkLabel}
      aria-pressed={isDarkMode}
      onClick={toggleTheme}
      className={cn(
        "relative inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      {isDarkMode ? (
        <Sun aria-hidden="true" className="size-4.5" />
      ) : (
        <Moon aria-hidden="true" className="size-4.5" />
      )}
    </button>
  );
}
