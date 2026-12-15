import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AppProviders } from "@/app/providers/app-providers";

import "./globals.css";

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
      <body className="min-h-screen antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
