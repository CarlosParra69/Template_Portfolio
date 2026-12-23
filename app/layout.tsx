import type { Metadata } from "next";
import { JetBrains_Mono, Mona_Sans } from "next/font/google";
import { CursorLens } from "@/components/effects/cursor-lens";
import { GlassFilter } from "@/components/effects/glass-filter";
import { LiquidCanvas } from "@/components/effects/liquid-canvas";
import { InlineScript } from "@/components/ui/inline-script";
import { ui } from "@/lib/content";
import { cx } from "@/lib/cx";
import { EFFECTS_KEY } from "@/lib/effects";
import "./globals.css";

// Instagram Sans es de Meta y no se puede usar aquí: Mona Sans es la libre más parecida con ancho variable.
const sans = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });

// Antes del primer pintado: si hay refracción (solo Chromium la aplica) y si la persona pausó los efectos.
const beforePaint = `var d=document.documentElement;d.dataset.refraction=navigator.userAgentData?"true":"false";try{if(localStorage.getItem("${EFFECTS_KEY}")==="off")d.dataset.effects="off"}catch(e){}`;

export const metadata: Metadata = { title: ui.siteTitle, description: ui.siteDescription };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={cx(sans.variable, mono.variable)} suppressHydrationWarning>
      <head>
        <InlineScript html={beforePaint} />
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
