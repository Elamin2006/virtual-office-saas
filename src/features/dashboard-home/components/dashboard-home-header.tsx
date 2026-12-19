interface DashboardHomeHeaderProps {
  greeting: string;
  subtitle: string;
}

export function DashboardHomeHeader({
  greeting,
  subtitle,
}: DashboardHomeHeaderProps) {
  return (
    <header className="min-w-0">
      <h1 className="text-heading-24 sm:text-heading-32 font-bold tracking-tight text-foreground">
        {greeting}
      </h1>

      <p className="body-sm-regular mt-1.5 text-muted-foreground">{subtitle}</p>
    </header>
  );
}
