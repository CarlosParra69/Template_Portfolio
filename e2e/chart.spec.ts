import { expect, test } from "@playwright/test";
import { placementTest, ui } from "../lib/content";

test("la dona muestra el frontend y cambia a backend", async ({ page }) => {
  await page.goto("/");
  const chart = page.getByRole("figure", { name: ui.chartTitle });
  const legend = chart.getByRole("list");
  await expect(legend).toContainText(/72\s*59\s%/);
  await expect(legend).toContainText(/51\s*41\s%/);

  const backend = chart.getByRole("button", { name: "Backend" });
  await backend.click();
  await expect(backend).toHaveAttribute("aria-pressed", "true");
  await expect(legend).toContainText(/33\s*52\s%/);
  await expect(legend).toContainText(/30\s*48\s%/);
  await expect(legend).not.toContainText("72");
});

test("la tabla para lectores de pantalla trae las dos partes", async ({ page }) => {
  await page.goto("/");
  const table = page.getByRole("table", { name: ui.chartTableCaption });
  for (const value of ["72", "51", "33", "30"]) await expect(table).toContainText(value);
});

test("cada barra de calificación mide lo que pesa su criterio", async ({ page }) => {
  await page.goto("/");
  for (const { name, weight } of placementTest.criteria) {
    const track = page.locator("#placement-test .meter", { hasText: name }).locator(".meter-track");
    const ratio = await track.evaluate((el) => el.firstElementChild!.getBoundingClientRect().width / el.getBoundingClientRect().width);
    expect(Math.round(ratio * 100)).toBe(weight);
  }
});
