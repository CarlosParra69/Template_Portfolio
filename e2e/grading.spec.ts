import { expect, test } from "@playwright/test";
import { placementTest } from "../lib/content";

test("cada barra de calificación mide lo que pesa su criterio", async ({ page }) => {
  await page.goto("/");
  for (const { name, weight } of placementTest.criteria) {
    const track = page.locator("#placement-test .meter", { hasText: name }).locator(".meter-track");
    const ratio = await track.evaluate((el) => el.firstElementChild!.getBoundingClientRect().width / el.getBoundingClientRect().width);
    expect(Math.round(ratio * 100)).toBe(weight);
  }
});

test("el proyecto no muestra conteo de commits", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main")).not.toContainText(/commits/i);
});
