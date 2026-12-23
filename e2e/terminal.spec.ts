import { expect, test, type Page } from "@playwright/test";
import { agentRules, profile, ui } from "../lib/content";
import { pauseEffects } from "./helpers";

const log = (page: Page) => page.getByRole("log");
const run = async (page: Page, command: string) => {
  await page.getByLabel(ui.terminalInputLabel).fill(command);
  await page.getByLabel(ui.terminalInputLabel).press("Enter");
};
// La intro termina con la respuesta de whoami; antes de eso no se escribe.
const ready = async (page: Page) => {
  await page.goto("/");
  await expect(log(page)).toContainText(profile.headline);
};

test("teclea whoami al cargar y dice desde qué dispositivo se mira", async ({ page }) => {
  await ready(page);
  await expect(log(page)).toContainText("whoami");
  await expect(log(page)).toContainText(`${ui.terminalDevice}: PC`);
});

test("agentes y Enter muestra la primera regla", async ({ page }) => {
  await ready(page);
  await run(page, "agentes");
  await expect(log(page)).toContainText(agentRules[0]);
});

test("el botón cv descarga el currículum", async ({ page }) => {
  await ready(page);
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "cv", exact: true }).click();
  expect((await download).suggestedFilename()).toBe("cv_carlos_parra.pdf");
});

test("proyectos desplaza hasta el proyecto y clear limpia", async ({ page }) => {
  await ready(page);
  await run(page, "proyectos");
  await expect(page.locator("#titulo-proyecto")).toBeInViewport();
  await run(page, "clear");
  await expect(log(page)).toBeEmpty();
});

test("con los efectos pausados la salida es inmediata", async ({ page }) => {
  // Con el reloj detenido no corre ningún temporizador: la salida no puede depender de uno.
  await page.clock.install({ time: new Date("2026-01-01T00:00:00") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:01"));
  await pauseEffects(page);
  await page.goto("/");
  await expect(log(page)).toContainText(profile.headline);
});

test("con los efectos activos la intro se teclea con el paso del tiempo", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-01-01T00:00:00") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:01"));
  await page.goto("/");
  await expect(page.getByLabel(ui.terminalInputLabel)).toBeVisible();
  await expect(log(page)).toBeEmpty();
  await expect(async () => {
    await page.clock.runFor(2000);
    await expect(log(page)).toContainText(profile.headline, { timeout: 500 });
  }).toPass();
});

test.describe("en móvil", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("el botón contacto funciona", async ({ page }) => {
    await ready(page);
    await expect(log(page)).toContainText(`${ui.terminalDevice}: móvil`);
    await page.getByRole("button", { name: "contacto" }).tap();
    await expect(log(page)).toContainText(profile.email);
  });
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("la terminal muestra quién soy", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".terminal-fallback")).toContainText(profile.headline);
  });
});
