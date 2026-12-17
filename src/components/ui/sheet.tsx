"use client";

import { Dialog } from "@base-ui/react/dialog";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

const Sheet = Dialog.Root;

interface SheetContentProps extends ComponentProps<typeof Dialog.Popup> {
  side?: "left" | "right";
  children: ReactNode;
}

function SheetContent({
  side = "left",
  className,
  children,
  ...props
}: SheetContentProps) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity" />

      <Dialog.Popup
        {...props}
        className={cn(
          "fixed inset-y-0 z-50 flex w-[280px] max-w-[85vw] flex-col",
          "border-e border-border bg-card shadow-xl outline-none",
          side === "left" ? "start-0" : "end-0",
          className,
        )}
      >
        {children}
      </Dialog.Popup>
    </Dialog.Portal>
  );
}

function SheetTrigger({
  className,
  ...props
}: ComponentProps<typeof Dialog.Trigger>) {
  return <Dialog.Trigger {...props} className={cn(className)} />;
}

function SheetTitle({
  className,
  ...props
}: ComponentProps<typeof Dialog.Title>) {
  return (
    <Dialog.Title
      {...props}
      className={cn("text-foreground font-semibold", className)}
    />
  );
}

function SheetDescription({
  className,
  ...props
}: ComponentProps<typeof Dialog.Description>) {
  return (
    <Dialog.Description
      {...props}
      className={cn("text-sm text-muted-foreground", className)}
    />
  );
}

function SheetClose({
  className,
  ...props
}: ComponentProps<typeof Dialog.Close>) {
  return <Dialog.Close {...props} className={cn(className)} />;
}

export {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetClose,
};
