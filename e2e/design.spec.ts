import { expect, test, type Page } from "@playwright/test";

// Se fija siempre: Chrome hereda el ajuste del sistema y la prueba no puede depender de él.
async function transparency(page: Page, value: "reduce" | "no-preference") {
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-transparency", value }],
  });
}

const backdrop = (page: Page) =>
  page
    .locator(".glass")
    .first()
    .evaluate((el) => getComputedStyle(el).backdropFilter);

test("en Chrome el vidrio refracta con el filtro SVG", async ({ page }) => {
  await transparency(page, "no-preference");
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-refraction", "true");
  await expect(page.locator("filter#liquid-glass")).toBeAttached();
  expect(await backdrop(page)).toContain("url(");
});

test("sin userAgentData usa el respaldo esmerilado", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, "userAgentData", { get: () => undefined, configurable: true });
  });
  await transparency(page, "no-preference");
  await page.goto("/");
  const value = await backdrop(page);
  expect(value).toContain("blur(");
  expect(value).not.toContain("url(");
});

test("con transparencia reducida el vidrio es sólido", async ({ page }) => {
  await transparency(page, "reduce");
  await page.goto("/");
  const style = await page
    .locator(".glass")
    .first()
    .evaluate((el) => {
      const { backdropFilter, backgroundColor, backgroundImage } = getComputedStyle(el);
      return { backdropFilter, backgroundColor, backgroundImage };
    });
  expect(style).toEqual({
    backdropFilter: "none",
    backgroundColor: "rgb(28, 25, 23)",
    backgroundImage: "none",
  });
});

test("usa las tipografías del diseño", async ({ page }) => {
  await page.goto("/");
  const family = (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((el) => getComputedStyle(el).fontFamily);
  expect(await family("h1")).toMatch(/Bricolage/i);
  expect(await family("body")).toMatch(/Instrument/i);
});
