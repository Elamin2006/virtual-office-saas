"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { STUDENT_COHORTS, type CohortFilter } from "@/features/students/data/students-mock";
import { cn } from "@/lib/utils";

interface StudentsDirectoryFiltersProps {
  cohort: CohortFilter;
  query: string;
  onCohortChange: (cohort: CohortFilter) => void;
  onQueryChange: (query: string) => void;
}

export function StudentsDirectoryFilters({ cohort, query, onCohortChange, onQueryChange }: StudentsDirectoryFiltersProps) {
  const options: CohortFilter[] = ["All", ...STUDENT_COHORTS];

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div role="group" aria-label="Filter by cohort" className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border border-border bg-muted/60 p-1">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={cohort === option}
            onClick={() => onCohortChange(option)}
            className={cn(
              "rounded-lg px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]",
              cohort === option ? "bg-card font-medium text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option}
          </button>
        ))}
      </div>
      <label className="relative block w-full lg:max-w-[240px]">
        <span className="sr-only">Search students</span>
        <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search students" className="h-10 rounded-lg pl-9 pr-3" />
      </label>
    </div>
  );
}
