"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const buttonTypography = [
  "font-sans",
  "text-[18px]",
  "leading-[28px]",
  "font-medium",
  "not-italic",
  "tracking-normal",
].join(" ");

const buttonVariants = cva(
  [
    "button-base",
    "inline-flex",
    "items-center",
    "justify-center",
    "shrink-0",
    "select-none",
    "whitespace-nowrap",
    "disabled:pointer-events-none",
    "[&_svg]:pointer-events-none",
    "[&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "button-primary",
          buttonTypography,
          "text-[var(--icon-inverse,#F2F2F3)]",
        ].join(" "),

        secondary: "button-secondary",

        text: "button-text",

        default: "bg-primary text-primary-foreground hover:bg-primary/80",

        outline: [
          "border-border",
          "bg-background",
          "hover:bg-muted",
          buttonTypography,
          "text-[var(--text-secondary,#0E7490)]",
          "disabled:text-[var(--text-disabled,#838996)]",
        ].join(" "),

        ghost: "hover:bg-muted hover:text-foreground",

        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",

        link: "text-primary underline-offset-4 hover:underline",
      },

      size: {
        "32": "button-size-32",
        "40": "button-size-40",
        "48": "button-size-48",
        "56": "button-size-56",

        default: "h-8 gap-1.5 px-2.5",
        xs: "h-6 gap-1 px-2 text-xs",
        sm: "h-7 gap-1 px-2.5",
        lg: "h-9 gap-1.5 px-2.5",
        icon: "size-8",
      },

      shape: {
        button: "",
        icon: "button-shape-icon",
      },
    },

    compoundVariants: [
      {
        variant: "primary",
        shape: "icon",
        class: "button-primary-icon",
      },

      {
        variant: "secondary",
        shape: "icon",
        class: "button-secondary-icon",
      },
    ],

    defaultVariants: {
      variant: "primary",
      size: "56",
      shape: "button",
    },
  },
);

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    leftIcon?: boolean;
    rightIcon?: boolean;
    iconPosition?: "left" | "right";
    children?: ReactNode;
  };

function Button({
  className,
  variant = "primary",
  size = "56",
  shape = "button",
  leftIcon = false,
  rightIcon = false,
  iconPosition = "right",
  children = "Button",
  disabled,
  ...props
}: ButtonProps) {
  const isIconButton = shape === "icon";

  const Icon = iconPosition === "left" ? ChevronLeft : ChevronRight;

  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({
          variant,
          size,
          shape,
          className,
        }),
      )}
      disabled={disabled}
      {...props}
    >
      {isIconButton ? (
        <Icon aria-hidden="true" size={16} strokeWidth={2} />
      ) : (
        <>
          {leftIcon && (
            <ChevronLeft aria-hidden="true" size={16} strokeWidth={2} />
          )}

          <span>{children}</span>

          {rightIcon && (
            <ChevronRight aria-hidden="true" size={16} strokeWidth={2} />
          )}
        </>
      )}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };

export type { ButtonProps };
