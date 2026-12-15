// import { forwardRef, type InputHTMLAttributes } from "react";

// import { cn } from "cn";

// export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
//   hasError?: boolean;
// }

// const Input = forwardRef<HTMLInputElement, InputProps>(
//   ({ className, hasError = false, ...props }, ref) => {
//     return (
//       <input
//         ref={ref}
//         data-slot="input"
//         aria-invalid={hasError || props["aria-invalid"] || undefined}
//         className={cn(
//           "flex h-12 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none transition-colors",
//           "placeholder:text-muted-foreground",
//           "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20",
//           "disabled:cursor-not-allowed disabled:opacity-50",
//           hasError
//             ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
//             : "border-input",
//           className,
//         )}
//         {...props}
//       />
//     );
//   },
// );

// Input.displayName = "Input";

// export { Input };

import { Input as InputPrimitive } from "@base-ui/react/input";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

function Input({ className, ...props }: ComponentProps<typeof InputPrimitive>) {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(
        "form-control body-md-regular min-w-0",

        className,
      )}
      {...props}
    />
  );
}

export { Input };