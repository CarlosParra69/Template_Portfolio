import type { Metadata } from "next";
import { ui } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = { title: ui.siteTitle, description: ui.siteDescription };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
