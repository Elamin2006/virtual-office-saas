import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

import { PATHS } from "./paths";

export function RouteErrorPage() {
  const error = useRouteError();

  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : "An unexpected application error occurred.";

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <section className="w-full max-w-lg space-y-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-destructive">
          Application error
        </p>

        <h1 className="text-2xl font-bold">Something went wrong</h1>

        <p className="text-sm text-muted-foreground">{message}</p>

        <Link
          to={PATHS.root}
          className="button-base button-primary button-size-48"
        >
          Return to application
        </Link>
      </section>
    </main>
  );
}
