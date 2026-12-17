"use client";

import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface PreferenceSwitchRowProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  onBlur?: () => void;
  name?: string;
  disabled?: boolean;
  className?: string;
}

export function PreferenceSwitchRow({
  id,
  label,
  description,
  checked,
  onCheckedChange,
  onBlur,
  name,
  disabled = false,
  className,
}: PreferenceSwitchRowProps) {
  const labelId = `${id}-label`;
  const descriptionId = description ? `${id}-description` : undefined;

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 border-t border-border py-3.5",
        className,
      )}
    >
      <div className="min-w-0">
        <p id={labelId} className="body-sm-regular text-foreground">
          {label}
        </p>

        {description && (
          <p
            id={descriptionId}
            className="body-xs-regular mt-0.5 text-muted-foreground"
          >
            {description}
          </p>
        )}
      </div>

      <Switch
        id={id}
        name={name}
        checked={checked}
        onCheckedChange={onCheckedChange}
        onBlur={onBlur}
        disabled={disabled}
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
      />
    </div>
  );
}
