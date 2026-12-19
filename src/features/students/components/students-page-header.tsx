"use client";

import { Download, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface StudentsPageHeaderProps {
  canManage: boolean;
  onInvite: () => void;
  onExport: () => void;
}

export function StudentsPageHeader({ canManage, onInvite, onExport }: StudentsPageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Students</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Finished recordings upload to Google Drive automatically.
        </p>
      </div>
      {canManage ? (
        <div className="flex flex-wrap items-center gap-3">
          <Button size="48" className="h-10! w-auto! rounded-lg px-4 text-sm!" onClick={onInvite}>
            <Plus aria-hidden="true" className="size-4" />
            Invite students
          </Button>
          <Button variant="outline" size="48" className="h-10! w-auto! rounded-lg px-4 text-sm!" onClick={onExport}>
            <Download aria-hidden="true" className="size-4" />
            Excel export
          </Button>
        </div>
      ) : null}
    </header>
  );
}
