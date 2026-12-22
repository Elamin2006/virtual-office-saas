import { Info } from "lucide-react";
import Link from "next/link";

import { PATHS } from "@/lib/paths";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

export function ProfileDemoNotice() {
  return (
    <section
      aria-labelledby="profile-demo-title"
      className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
          <Info aria-hidden="true" className="size-5" />
        </span>

        <div className="min-w-0">
          <h2
            id="profile-demo-title"
            className="text-base font-semibold tracking-tight text-foreground"
          >
            Demo session
          </h2>

          <p className="body-sm-regular mt-1 text-muted-foreground">
            You are viewing the local authorization demo. Profile, membership,
            and organization details are loaded from the server only for a
            signed-in account.
          </p>

          <Link
            href={PATHS.login}
            className={`button-primary body-sm-medium mt-4 inline-flex h-10 items-center justify-center rounded-lg px-4 transition ${FOCUS_RING_CLASSES}`}
          >
            Sign in with a real account
          </Link>
        </div>
      </div>
    </section>
  );
}
