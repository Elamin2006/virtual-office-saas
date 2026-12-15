interface AuthorizationSectionPageProps {
  section: string;
}

export default function AuthorizationSectionPage({
  section,
}: AuthorizationSectionPageProps) {
  return (
    <section className="mx-auto max-w-5xl">
      <p className="text-sm font-medium text-primary">
        Permission-protected section
      </p>

      <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
        {section}
      </h1>

      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
        Your current session has permission to access this section. The
        feature-specific interface and API integration can be implemented here.
      </p>

      <div className="mt-6 rounded-xl border border-border bg-card p-5">
        <p className="text-sm font-medium">Authorization status</p>

        <p className="mt-1 text-sm text-muted-foreground">
          Access granted by the frontend permission guard.
        </p>
      </div>
    </section>
  );
}
