import { expect, test, type Page } from "@playwright/test";

const liquid = (page: Page) => page.locator("[data-liquid]");
const lens = (page: Page) => page.getByTestId("cursor-lens");

test("el fondo líquido arranca con WebGL", async ({ page }) => {
  await page.goto("/");
  await expect(liquid(page)).toHaveAttribute("data-liquid", "on");
});

test("sin WebGL queda el degradado", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(liquid(page)).toHaveAttribute("data-liquid", "off");
  await expect(liquid(page)).toBeVisible();
  expect(await liquid(page).evaluate((el) => getComputedStyle(el).backgroundImage)).toContain("gradient");
  expect(errors).toEqual([]);
});

test("al perder el contexto vuelve al degradado", async ({ page }) => {
  await page.goto("/");
  await expect(liquid(page)).toHaveAttribute("data-liquid", "on");
  await liquid(page)
    .locator("canvas")
    .evaluate((canvas: HTMLCanvasElement) => {
      canvas.getContext("webgl2")!.getExtension("WEBGL_lose_context")!.loseContext();
    });
  await expect(liquid(page)).toHaveAttribute("data-liquid", "off");
});

test("con movimiento reducido el fondo queda fijo y no hay lente", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(liquid(page)).toHaveAttribute("data-liquid", "static");
  await page.mouse.move(600, 400);
  await expect(lens(page)).toHaveCount(0);
});

test("la lente se pega a los botones", async ({ page }) => {
  await page.goto("/");
  await expect(lens(page)).toBeAttached();
  const button = page.locator("header a[download]");
  await button.hover();
  await expect(lens(page)).toHaveAttribute("data-state", "magnet");
  await expect
    .poll(async () => Math.abs((await lens(page).boundingBox())!.width - (await button.boundingBox())!.width - 8))
    .toBeLessThan(2);
});

test("el brillo del vidrio sigue al cursor", async ({ page }) => {
  await page.goto("/");
  await expect(lens(page)).toBeAttached();
  const header = page.locator("header .glass").first();
  const box = (await header.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.25, box.y + 4);
  await expect.poll(() => header.evaluate((el: HTMLElement) => el.style.getPropertyValue("--gx"))).toBe("25%");
});

test.describe("en pantalla táctil", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("no hay lente y cada toque deja una onda", async ({ page }) => {
    await page.goto("/");
    await expect(liquid(page)).toHaveAttribute("data-liquid", "on");
    await page.touchscreen.tap(200, 600);
    await expect(page.getByTestId("ripple")).toBeAttached();
    await expect(lens(page)).toHaveCount(0);
  });
});
