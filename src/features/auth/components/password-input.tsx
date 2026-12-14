import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface PasswordInputProps extends ComponentProps<typeof Input> {
  allowVisibilityToggle?: boolean;
}

export function PasswordInput({
  allowVisibilityToggle = true,
  className,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative min-w-0">
      <Input
        {...props}
        type={visible ? "text" : "password"}
        className={cn(allowVisibilityToggle && "pe-11", className)}
      />

      {allowVisibilityToggle && (
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="absolute inset-e-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
        >
          {visible ? (
            <EyeOff aria-hidden="true" className="size-4" />
          ) : (
            <Eye aria-hidden="true" className="size-4" />
          )}
        </button>
      )}
    </div>
  );
}
