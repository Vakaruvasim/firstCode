import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "macOS-like Emulator UI (Client-only)",
  description: "A client-side desktop environment simulation built with Next.js App Router.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

