import type { Metadata } from "next";
import { Ubuntu_Sans_Mono } from "next/font/google";
import { CursorLens } from "@/components/effects/cursor-lens";
import { GlassFilter } from "@/components/effects/glass-filter";
import { LiquidCanvas } from "@/components/effects/liquid-canvas";
import { InlineScript } from "@/components/ui/inline-script";
import { ui } from "@/lib/content";
import { detectDevice } from "@/lib/device";
import "./globals.css";

// La letra de la terminal de Ubuntu, en todo el sitio.
const mono = Ubuntu_Sans_Mono({ subsets: ["latin"], variable: "--font-ubuntu" });

// Corre antes del primer pintado. Aplica el tema elegido (oscuro si no hay). Los celulares llevan efectos ligeros; en el resto,
// solo Chromium aplica filtros SVG en backdrop-filter.
const bootEffects = `{const d=document.documentElement.dataset,lite=(${detectDevice})({coarsePointer:matchMedia("(pointer: coarse)").matches,shortSide:Math.min(screen.width,screen.height)})==="móvil";d.lite=lite;d.refraction=!lite&&!!navigator.userAgentData;d.theme="dark";try{if(localStorage.getItem("theme")==="light")d.theme="light"}catch{}}`;

export const metadata: Metadata = { title: ui.siteTitle, description: ui.siteDescription };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={mono.variable} suppressHydrationWarning>
      <head>
        <InlineScript html={bootEffects} />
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
