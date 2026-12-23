import { expect, test, type Page } from "@playwright/test";
import { demo } from "../lib/content";

const screen = (page: Page) => page.getByTestId("demo-screen");
const tab = (page: Page, name: string) => page.locator("#placement-test").getByRole("button", { name, exact: true });

// Con el reloj detenido, las escenas solo avanzan cuando la prueba adelanta el tiempo.
async function open(page: Page) {
  await page.clock.install({ time: new Date("2026-01-01T00:00:00") });
  await page.goto("/");
  await page.clock.pauseAt(new Date("2026-01-01T00:01:00"));
  await screen(page).scrollIntoViewIfNeeded();
}

test("la demo recorre sola el examen y los resultados, y vuelve a empezar", async ({ page }) => {
  await open(page);
  for (const scene of demo.scenes) {
    await expect(screen(page)).toHaveAttribute("data-scene", scene.id);
    await page.clock.runFor(scene.ms + 50);
  }
  await expect(screen(page)).toHaveAttribute("data-scene", demo.scenes[0].id);
});

test("las pestañas saltan entre examen y resultados", async ({ page }) => {
  await open(page);
  await tab(page, demo.tabs.results).click();
  await expect(tab(page, demo.tabs.results)).toHaveAttribute("aria-pressed", "true");
  await expect(screen(page)).toHaveAttribute("data-scene", "grading");
  await tab(page, demo.tabs.exam).click();
  await expect(screen(page)).toHaveAttribute("data-scene", "requirements");
});

test("no publica capturas y avisa que la demo es una recreación", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('img[src*="placement-test"]')).toHaveCount(0);
  await expect(page.locator("#placement-test")).toContainText(demo.note);
  expect((await request.get("/placement-test/landing.png")).status()).toBe(404);
});
