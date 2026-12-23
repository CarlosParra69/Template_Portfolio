import { expect, test, type Page } from "@playwright/test";

const html = (page: Page) => page.locator("html");
const backdrop = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => getComputedStyle(el).backdropFilter);
const canvasScale = (page: Page) =>
  page.locator("[data-liquid] canvas").evaluate((el: HTMLCanvasElement) => el.width / el.clientWidth);
/** Deja el título apenas asomado por debajo: ahí su animación de entrada está al comienzo. */
const peek = (page: Page) =>
  page.locator("#titulo-habilidades").evaluate((el) => {
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - window.innerHeight + 20, behavior: "instant" });
  });
const title = (page: Page) =>
  page.locator("#titulo-habilidades > span").evaluate((el) => {
    const style = getComputedStyle(el);
    return { weight: Number(style.fontWeight), opacity: Number(style.opacity) };
  });

const phones = [
  { name: "en vertical", viewport: { width: 390, height: 844 } },
  { name: "en horizontal", viewport: { width: 844, height: 390 } },
];

for (const { name, viewport } of phones) {
  test.describe(`en un celular ${name}`, () => {
    test.use({ viewport, deviceScaleFactor: 3, hasTouch: true, isMobile: true });

    test("el vidrio no refracta y solo el encabezado desenfoca", async ({ page }) => {
      await page.goto("/");
      await expect(html(page)).toHaveAttribute("data-lite", "true");
      await expect(html(page)).toHaveAttribute("data-refraction", "false");
      expect(await backdrop(page, "header .glass")).toContain("blur(");
      expect(await backdrop(page, "header .glass")).not.toContain("url(");
      expect(await backdrop(page, "main .glass")).toBe("none");
    });

    test("el fondo líquido sigue animado con menos píxeles", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("[data-liquid]")).toHaveAttribute("data-liquid", "on");
      expect(await canvasScale(page)).toBeLessThanOrEqual(0.4);
    });

    test("el fondo líquido se pausa mientras se desplaza", async ({ page }) => {
      await page.addInitScript(() => {
        const draw = WebGL2RenderingContext.prototype.drawArrays;
        Object.assign(window, { draws: 0 });
        WebGL2RenderingContext.prototype.drawArrays = function (...args) {
          (window as unknown as { draws: number }).draws += 1;
          draw.apply(this, args);
        };
      });
      await page.goto("/");
      await expect(page.locator("[data-liquid]")).toHaveAttribute("data-liquid", "on");
      const draws = await page.evaluate(async () => {
        const count = () => (window as unknown as { draws: number }).draws;
        const scrollFor = async (ms: number) => {
          const end = performance.now() + ms;
          while (performance.now() < end) {
            window.scrollBy({ top: 4, behavior: "instant" });
            await new Promise(requestAnimationFrame);
          }
        };
        await scrollFor(300);
        const before = count();
        await scrollFor(600);
        return count() - before;
      });
      expect(draws).toBeLessThanOrEqual(1);
      // Al quedarse quieta, vuelve a moverse.
      const still = await page.evaluate(() => (window as unknown as { draws: number }).draws);
      await expect.poll(() => page.evaluate(() => (window as unknown as { draws: number }).draws)).toBeGreaterThan(still + 3);
    });

    test("los títulos entran sin cambiar de grosor", async ({ page }) => {
      await page.goto("/");
      await peek(page);
      await expect.poll(async () => (await title(page)).opacity).toBeLessThan(0.9);
      expect((await title(page)).weight).toBeGreaterThanOrEqual(700);
    });
  });
}

for (const { name, options } of [
  { name: "en PC", options: { viewport: { width: 1280, height: 720 } } },
  { name: "en tablet", options: { viewport: { width: 820, height: 1180 }, hasTouch: true, isMobile: true } },
]) {
  test.describe(name, () => {
    test.use(options);

    test("los efectos van completos", async ({ page }) => {
      await page.goto("/");
      await expect(html(page)).toHaveAttribute("data-lite", "false");
      expect(await backdrop(page, "header .glass")).toContain("url(");
      expect(await backdrop(page, "main .glass")).toContain("url(");
      await expect(page.locator("[data-liquid]")).toHaveAttribute("data-liquid", "on");
      expect(await canvasScale(page)).toBeGreaterThanOrEqual(0.45);
    });
  });
}
