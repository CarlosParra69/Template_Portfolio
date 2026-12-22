import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { CursorLens } from "@/components/effects/cursor-lens";
import { GlassFilter } from "@/components/effects/glass-filter";
import { LiquidCanvas } from "@/components/effects/liquid-canvas";
import { InlineScript } from "@/components/ui/inline-script";
import { ui } from "@/lib/content";
import { cx } from "@/lib/cx";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-bricolage" });
const body = Instrument_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-instrument" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });

// Solo Chromium aplica filtros SVG en backdrop-filter; se detecta antes del primer pintado.
const detectRefraction = `document.documentElement.dataset.refraction=navigator.userAgentData?"true":"false"`;

export const metadata: Metadata = { title: ui.siteTitle, description: ui.siteDescription };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={cx(display.variable, body.variable, mono.variable)} suppressHydrationWarning>
      <head>
        <InlineScript html={detectRefraction} />
      </head>
      <body>
        <GlassFilter />
        <LiquidCanvas />
        {children}
        <CursorLens />
      </body>
    </html>
  );
}
