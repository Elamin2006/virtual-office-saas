export function AccountSessionsPageHeader() {
  return (
    <header className="flex flex-col gap-1.5">
      <p className="body-xs-medium uppercase tracking-widest text-[var(--action-primary-default)] dark:text-violet-300">
        Account security
      </p>

      <h1 className="text-heading-32 font-bold tracking-tight text-foreground">
        Active Sessions
      </h1>

      <p className="body-sm-regular max-w-2xl text-muted-foreground">
        Review the devices signed in to your account and sign out any browser
        or device you no longer use.
      </p>
    </header>
  );
}
