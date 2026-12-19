import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ReportsPageHeaderProps {
  title: string;
  description: string;
  onExport: () => void;
  exportDisabled?: boolean;
}

export function ReportsPageHeader({
  title,
  description,
  onExport,
  exportDisabled = false,
}: ReportsPageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-heading-32 font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="body-sm-regular mt-1.5 text-muted-foreground">
          {description}
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        size="48"
        disabled={exportDisabled}
        onClick={onExport}
        className="h-10! w-auto! shrink-0 rounded-lg px-4 text-sm!"
      >
        <Download aria-hidden="true" className="size-4" />
        Export Excel
      </Button>
    </header>
  );
}
