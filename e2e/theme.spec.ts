import { expect, test, type Page } from "@playwright/test";

const html = (page: Page) => page.locator("html");
const toggle = (page: Page) => page.getByRole("button", { name: "Modo claro" });
const liquid = (page: Page) => page.locator("[data-liquid]");

/** Luminancia relativa (0 negro, 1 blanco) de un color `#rrggbb` o `rgb()`. */
function luminance(color: string) {
  const channels = color.startsWith("#")
    ? [1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16))
    : color.match(/[\d.]+/g)!.slice(0, 3).map(Number);
  const [r, g, b] = channels.map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Brillo medio (0–255) del fondo líquido, sin el contenido encima. */
async function backgroundBrightness(page: Page) {
  await page.addStyleTag({ content: "body > :not([data-liquid]) { visibility: hidden }" });
  await page.waitForTimeout(1500); // fundido de entrada del canvas
  const png = (await page.screenshot()).toString("base64");
  return page.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 32;
    const context = canvas.getContext("2d")!;
    context.drawImage(image, 0, 0, 32, 32);
    const pixels = context.getImageData(0, 0, 32, 32).data;
    let sum = 0;
    for (let i = 0; i < pixels.length; i += 4) sum += pixels[i] + pixels[i + 1] + pixels[i + 2];
    return sum / (32 * 32 * 3);
  }, png);
}

test("empieza en oscuro, cambia a claro y lo recuerda", async ({ page }) => {
  await page.goto("/");
  await expect(html(page)).toHaveAttribute("data-theme", "dark");
  await expect(toggle(page)).toHaveAttribute("aria-pressed", "false");

  await toggle(page).click();
  await expect(html(page)).toHaveAttribute("data-theme", "light");
  await expect(toggle(page)).toHaveAttribute("aria-pressed", "true");

  await page.reload();
  await expect(html(page)).toHaveAttribute("data-theme", "light");
  await expect(toggle(page)).toHaveAttribute("aria-pressed", "true");

  await toggle(page).click();
  await expect(html(page)).toHaveAttribute("data-theme", "dark");
});

test("en claro el texto se lee sobre el fondo", async ({ page }) => {
  await page.goto("/");
  await toggle(page).click();
  const colors = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return Object.fromEntries(["ink", "paper", "muted", "rose"].map((name) => [name, style.getPropertyValue(`--color-${name}`).trim()]));
  });
  const ink = luminance(colors.ink);
  expect(ink).toBeGreaterThan(0.8);
  for (const name of ["paper", "muted", "rose"]) {
    expect((ink + 0.05) / (luminance(colors[name]) + 0.05), name).toBeGreaterThanOrEqual(4.5);
  }
  for (const selector of ["header nav a", "#placement-test .lead", "header .glass"]) {
    const color = await page.locator(selector).first().evaluate((el) => getComputedStyle(el).color);
    expect(luminance(color), selector).toBeLessThan(0.2);
  }
});

test("el fondo líquido sigue al tema", async ({ page }) => {
  await page.goto("/");
  await expect(liquid(page)).toHaveAttribute("data-liquid", "on");
  await toggle(page).click();
  expect(await backgroundBrightness(page)).toBeGreaterThan(200);
});

test("en oscuro el fondo sigue oscuro", async ({ page }) => {
  await page.goto("/");
  await expect(liquid(page)).toHaveAttribute("data-liquid", "on");
  expect(await backgroundBrightness(page)).toBeLessThan(90);
});

test("sin almacenamiento disponible el botón igual cambia", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get: () => {
        throw new DOMException("bloqueado", "SecurityError");
      },
    });
  });
  await page.goto("/");
  await toggle(page).click();
  await expect(html(page)).toHaveAttribute("data-theme", "light");
  expect(errors).toEqual([]);
});

test.describe("en un celular angosto", () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });

  test("el botón cabe en el encabezado", async ({ page }) => {
    await page.goto("/");
    const header = (await page.locator("header .glass").first().boundingBox())!;
    const button = (await toggle(page).boundingBox())!;
    expect(button.x + button.width).toBeLessThanOrEqual(header.x + header.width);
    await toggle(page).tap();
    await expect(html(page)).toHaveAttribute("data-theme", "light");
  });
});
