import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const marketingButtonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold",
    "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-blue-600 text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700 focus-visible:outline-blue-600",
        secondary:
          "border border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-slate-900",
        inverse:
          "bg-white text-slate-950 hover:bg-blue-50 focus-visible:outline-white",
        "inverse-outline":
          "border border-white/25 bg-white/5 text-white hover:border-white/40 hover:bg-white/10 focus-visible:outline-white",
        ghost:
          "text-slate-700 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-blue-600",
      },
      size: {
        sm: "h-9 px-3.5 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-5 text-sm sm:text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type MarketingLinkButtonProps = Omit<ComponentProps<typeof Link>, "className"> &
  VariantProps<typeof marketingButtonVariants> & {
    className?: string;
    children: ReactNode;
  };

export function MarketingLinkButton({
  className,
  variant,
  size,
  children,
  ...props
}: MarketingLinkButtonProps) {
  return (
    <Link
      className={cn(marketingButtonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </Link>
  );
}
