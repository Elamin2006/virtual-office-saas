interface ReportsPageHeaderProps {
  title: string;
  description: string;
}

export function ReportsPageHeader({
  title,
  description,
}: ReportsPageHeaderProps) {
  return (
    <header className="min-w-0">
      <h1 className="text-heading-32 font-bold tracking-tight text-foreground">
        {title}
      </h1>

      <p className="body-sm-regular mt-1.5 text-muted-foreground">
        {description}
      </p>
    </header>
  );
}
