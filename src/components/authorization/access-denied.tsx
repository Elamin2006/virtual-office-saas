import { ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

import { PATHS } from "@/app/router/paths";

interface AccessDeniedProps {
  title?: string;
  description?: string;
}

export function AccessDenied({
  title = "Access denied",
  description = "Your current account does not have permission to access this page.",
}: AccessDeniedProps) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <ShieldAlert aria-hidden="true" className="size-7" />
        </div>

        <h1 className="mt-5 text-2xl font-semibold tracking-tight">{title}</h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {description}
        </p>

        <Link
          to={PATHS.dashboard}
          className="button-base button-primary button-size-48 mt-6"
        >
          Return to dashboard
        </Link>
      </section>
    </main>
  );
}
