"use client";

import dynamic from "next/dynamic";

const LegacyApp = dynamic(() => import("../App"), {
  ssr: false,
  loading: () => (
    <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <p className="text-sm text-muted-foreground">Loading Cirvo...</p>
    </main>
  ),
});

export function NextApp() {
  return <LegacyApp />;
}
