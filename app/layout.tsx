
import type { Metadata } from "next";
import type { ReactNode } from "react";

import "../src/index.css";

export const metadata: Metadata = {
  title: "Cirvo | Virtual Office",
  description: "A virtual office platform for modern teams.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
