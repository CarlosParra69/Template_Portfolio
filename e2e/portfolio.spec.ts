import { expect, test } from "@playwright/test";
import { intro, projects, services, ui } from "../lib/content";

test("se presenta en primera persona sin desplazarse", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#inicio").getByText(intro)).toBeInViewport({ ratio: 0.99 });
});

test("cuenta en qué puede ayudar, sin hablar de supervisar agentes", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#soluciones");
  await expect(section.getByRole("heading", { level: 2, name: ui.servicesTitle })).toBeAttached();
  await expect(section.getByRole("heading", { level: 3 })).toHaveText(services.map((service) => service.name));
  await expect(page.locator("body")).not.toContainText(/supervisi[oó]n de agentes|superviso agentes/i);
});

test("muestra las soluciones en producción", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#proyectos");
  await expect(section.getByRole("heading", { level: 2, name: ui.projectsTitle })).toBeAttached();
  await expect(section.getByRole("heading", { level: 3 })).toHaveText([
    projects.placementTest.title,
    projects.foundation.title,
    projects.hiring.title,
  ]);
  await expect(section).toContainText("2500+ usuarios");

  const image = section.getByRole("img", { name: projects.foundation.imageAlt });
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
  await expect(section.locator(`a[href="${projects.foundation.liveUrl}"]`)).toBeAttached();

  // La contratación muestra su portada y enlaza a la aplicación, como los otros proyectos.
  const hiring = section.getByRole("article", { name: projects.hiring.title });
  const entry = hiring.getByRole("img", { name: projects.hiring.imageAlt });
  await entry.scrollIntoViewIfNeeded();
  await expect.poll(() => entry.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
  await expect(hiring.getByRole("link", { name: ui.liveDemo })).toHaveAttribute("href", projects.hiring.liveUrl);
});

test("no nombra a terceros del examen", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).not.toContainText(/nicol[aá]s/i);
});

test("ya no detalla criterios de calificación ni cuenta commits", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".meter")).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText(/commits/i);
});
