"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { StudentRecord } from "@/features/students/data/students-mock";

interface StudentMessageDialogProps {
  student: StudentRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (message: string) => void;
}

export function StudentMessageDialog({ student, open, onOpenChange, onSubmit }: StudentMessageDialogProps) {
  const [message, setMessage] = useState("");

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setMessage("");
    onOpenChange(nextOpen);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) return;
    onSubmit(message.trim());
    setMessage("");
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogTitle>Message {student?.name ?? "student"}</DialogTitle>
        <DialogDescription className="mt-1">Compose a message. Sending is simulated locally because messaging is not connected to a backend.</DialogDescription>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-foreground">Message</span>
            <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={5} required maxLength={1000} placeholder="Write your message..." className="form-control h-auto! min-h-28 resize-y py-3" />
            <span className="block text-right text-xs text-muted-foreground">{message.length}/1000</span>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="48" className="h-10! w-auto! rounded-lg px-4 text-sm!" onClick={() => handleOpenChange(false)}>Cancel</Button>
            <Button type="submit" size="48" disabled={!message.trim() || !student} className="h-10! w-auto! rounded-lg px-4 text-sm!">Send message <Mail aria-hidden="true" className="size-4" /></Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
