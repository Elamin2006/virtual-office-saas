import Link from "next/link";
import type { ReactNode } from "react";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

interface DashboardSectionLinkProps {
  href: string;
  children: ReactNode;
}

export function DashboardSectionLink({
  href,
  children,
}: DashboardSectionLinkProps) {
  return (
    <Link
      href={href}
      className={`body-sm-regular shrink-0 text-blue-600 transition-colors hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300 ${FOCUS_RING_CLASSES}`}
    >
      {children}
    </Link>
  );
}
