"use client";

import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RecordingsOutlineButtonProps {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  title?: string;
  className?: string;
  "aria-label"?: string;
}

export function RecordingsOutlineButton({
  children,
  onClick,
  disabled,
  title,
  className,
  ...props
}: RecordingsOutlineButtonProps) {
  return (
    <Button
      type="button"
      variant="outline"
      size="48"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={cn(
        "h-10! w-auto! rounded-lg border-slate-300 px-4 text-sm! font-medium! text-foreground! hover:bg-muted disabled:border-slate-300 disabled:text-muted-foreground!",
        className,
      )}
      {...props}
    >
      {children}
    </Button>
  );
}
