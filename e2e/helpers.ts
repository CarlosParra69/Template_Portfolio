import type { Page } from "@playwright/test";

/** Simula un sistema que pide reducir movimiento y transparencia, como Windows con los efectos apagados. */
export async function systemReduces(page: Page) {
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-reduced-motion", value: "reduce" },
      { name: "prefers-reduced-transparency", value: "reduce" },
    ],
  });
}

/** Como si la persona ya hubiera pulsado «Pausar efectos» en una visita anterior. */
export const pauseEffects = (page: Page) => page.addInitScript(() => localStorage.setItem("efectos", "off"));
