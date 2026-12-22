"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import type { WorkspacesPaginationMeta } from "@/features/workspaces/api/workspaces-api";
import { formatWorkspacesRange } from "@/features/workspaces/lib/workspace-display";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface WorkspacesPaginationProps {
  meta: WorkspacesPaginationMeta;
  itemCount: number;
  isFetching: boolean;
  onPageChange: (page: number) => void;
}

export function WorkspacesPagination({
  meta,
  itemCount,
  isFetching,
  onPageChange,
}: WorkspacesPaginationProps) {
  if (meta.total === 0) {
    return null;
  }

  const hasPrevious = meta.currentPage > 1;
  const hasNext = meta.currentPage < meta.lastPage;
  const rangeLabel = formatWorkspacesRange(meta, itemCount);

  return (
    <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="body-sm-regular text-muted-foreground">{rangeLabel}</p>

      <div className="flex items-center gap-2">
        <span className="body-xs-regular whitespace-nowrap text-muted-foreground">
          Page {meta.currentPage} of {meta.lastPage}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(meta.currentPage - 1)}
          disabled={!hasPrevious || isFetching}
          aria-label="Previous page"
          className={cn(
            "body-sm-regular inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-transparent px-3 text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50 dark:border-border",
            FOCUS_RING_CLASSES,
          )}
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
          Previous
        </button>

        <button
          type="button"
          onClick={() => onPageChange(meta.currentPage + 1)}
          disabled={!hasNext || isFetching}
          aria-label="Next page"
          className={cn(
            "body-sm-regular inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-transparent px-3 text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50 dark:border-border",
            FOCUS_RING_CLASSES,
          )}
        >
          Next
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  );
}
