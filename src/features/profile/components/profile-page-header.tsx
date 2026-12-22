export function ProfilePageHeader() {
  return (
    <header className="flex flex-col gap-1.5">
      <p className="body-xs-medium uppercase tracking-widest text-[var(--action-primary-default)] dark:text-violet-300">
        Account &amp; organization
      </p>

      <h1 className="text-heading-32 font-bold tracking-tight text-foreground">
        Profile &amp; organization
      </h1>

      <p className="body-sm-regular max-w-2xl text-muted-foreground">
        Review the signed-in account, active organization context, membership
        records, and role-based interface access returned by the server.
      </p>
    </header>
  );
}
