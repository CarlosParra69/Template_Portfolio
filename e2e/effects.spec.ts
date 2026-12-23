import { expect, test, type Page } from "@playwright/test";
import { pauseEffects, systemReduces } from "./helpers";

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

test("los efectos corren aunque el sistema pida reducirlos", async ({ page }) => {
  await systemReduces(page);
  await page.goto("/");
  await expect(liquid(page)).toHaveAttribute("data-liquid", "on");
  await page.mouse.move(600, 400);
  await expect(lens(page)).toBeAttached();
  const backdrop = await page.locator("header .glass").first().evaluate((el) => getComputedStyle(el).backdropFilter);
  expect(backdrop).toContain("url(");
  // El líquido se mueve de verdad: dos capturas del fondo, sin el contenido, no pueden ser iguales.
  await page.addStyleTag({ content: "body > :not([data-liquid]) { visibility: hidden }" });
  await page.waitForTimeout(1500); // fundido de entrada del canvas
  const before = await page.screenshot();
  await page.waitForTimeout(800);
  expect((await page.screenshot()).equals(before)).toBe(false);
});

test("Pausar efectos detiene todo, se recuerda al recargar y se puede volver atrás", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Pausar efectos" }).click();
  const paused = async () => {
    await expect(liquid(page)).toHaveAttribute("data-liquid", "static");
    await page.mouse.move(600, 400);
    await expect(lens(page)).toHaveCount(0);
    await expect(page.locator("header .glass").first()).toHaveCSS("backdrop-filter", "none");
  };
  await paused();
  await page.reload();
  await paused();
  await page.getByRole("button", { name: "Activar efectos" }).click();
  await expect(liquid(page)).toHaveAttribute("data-liquid", "on");
  await page.mouse.move(500, 300);
  await expect(lens(page)).toBeAttached();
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

test("con los efectos pausados cada sección está completa al llegar", async ({ page }) => {
  await pauseEffects(page);
  await page.goto("/");
  for (const section of await page.locator("main section[id]").all()) {
    await section.scrollIntoViewIfNeeded();
    expect(await section.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  }
});

// Peso del texto visible de un título; el h2 conserva el estado final para reservar el espacio.
const titleWeight = (page: Page) =>
  page.locator("#titulo-habilidades > span").evaluate((el) => Number(getComputedStyle(el).fontWeight));
const peek = (page: Page) =>
  page.locator("#titulo-habilidades").evaluate((el) => {
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - window.innerHeight + 20, behavior: "instant" });
  });

test("los títulos ganan peso al entrar en pantalla", async ({ page }) => {
  await page.goto("/");
  await peek(page);
  await expect.poll(() => titleWeight(page)).toBeLessThan(500);
  await page.locator("#titulo-habilidades").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect.poll(() => titleWeight(page)).toBeGreaterThanOrEqual(700);
});

test("con los efectos pausados el título no cambia de peso", async ({ page }) => {
  await pauseEffects(page);
  await page.goto("/");
  await peek(page);
  expect(await titleWeight(page)).toBe(720);
});

test("las letras del nombre reaccionan al cursor", async ({ page }) => {
  await page.goto("/");
  await expect(lens(page)).toBeAttached();
  const letter = page.locator("h1 [data-letter]").first();
  const settings = () => letter.evaluate((el: HTMLElement) => el.style.fontVariationSettings);
  expect(await settings()).toBe("");
  const box = (await letter.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await expect.poll(settings).toMatch(/"wdth" 1(0[5-9]|10)/);
  await expect(page.getByRole("heading", { level: 1, name: "Carlos Parra" })).toBeVisible();
});

test("cambiar la dona usa una transición de vista", async ({ page }) => {
  await page.addInitScript(() => {
    const original = document.startViewTransition.bind(document);
    Object.assign(window, { transitions: 0 });
    document.startViewTransition = (update) => {
      (window as unknown as { transitions: number }).transitions += 1;
      return original(update);
    };
  });
  await page.goto("/");
  await expect(lens(page)).toBeAttached();
  await page.getByRole("button", { name: "Backend" }).click();
  await expect(page.getByRole("button", { name: "Backend" })).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => (window as unknown as { transitions: number }).transitions)).toBe(1);
});
