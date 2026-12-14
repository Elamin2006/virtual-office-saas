import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

function Field({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="field"
      className={cn("flex w-full flex-col gap-2", className)}
      {...props}
    />
  );
}

function FieldLabel({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      data-slot="field-label"
      className={cn("body-sm-medium w-fit text-foreground", className)}
      {...props}
    />
  );
}

function FieldError({ className, children, ...props }: ComponentProps<"p">) {
  if (!children) {
    return null;
  }

  return (
    <p
      role="alert"
      data-slot="field-error"
      className={cn("body-sm-regular text-destructive", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export { Field, FieldError, FieldLabel };
