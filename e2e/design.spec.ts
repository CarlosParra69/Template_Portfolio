import { expect, test, type Page } from "@playwright/test";
import { placementTest } from "../lib/content";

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

for (const width of [360, 390]) {
  test(`a ${width} px el correo no se parte dentro del dominio`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const lines = await page.locator('#contacto a[href^="mailto:"] .text-muted').evaluate((el) => {
      const tops = new Set<number>();
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let inDomain = false;
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? "";
        for (let i = 0; i < text.length; i++) {
          inDomain ||= text[i] === "@";
          if (!inDomain) continue;
          const range = document.createRange();
          range.setStart(node, i);
          range.setEnd(node, i + 1);
          tops.add(Math.round(range.getBoundingClientRect().top));
        }
      }
      return tops.size;
    });
    expect(lines).toBe(1);
  });
}

test("al retroceder con el teclado, el foco no queda bajo el encabezado", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); // desplazamiento instantáneo
  await page.goto("/");
  await page.locator("#contacto a").last().focus();
  const covered: string[] = [];
  for (let i = 0; i < 16; i++) {
    await page.keyboard.press("Shift+Tab");
    const name = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const header = document.querySelector("header .glass")!.getBoundingClientRect();
      return el.getBoundingClientRect().top < header.bottom ? el.innerText || el.tagName : null;
    });
    if (name) covered.push(name);
  }
  expect(covered).toEqual([]);
});

test("con mouse, la galería avanza con una flecha y muestra un punto por captura", async ({ page }) => {
  await page.goto("/");
  const gallery = page.locator(".gallery");
  await gallery.scrollIntoViewIfNeeded();
  // Las flechas y los puntos son pseudoelementos: se buscan en el árbol de accesibilidad de Chrome.
  const session = await page.context().newCDPSession(page);
  const { nodes } = await session.send("Accessibility.getFullAXTree");
  const named = (name: string) => nodes.find((node) => node.name?.value === name && !node.ignored);
  const next = named("Captura siguiente");
  expect(next?.role?.value).toBe("button");
  // Chrome expone cada punto como un enlace con el nombre de su captura.
  for (const shot of placementTest.shots) {
    const dot = nodes.find((node) => node.role?.value === "link" && node.name?.value === shot.alt);
    expect(dot, shot.alt).toBeDefined();
  }

  const { model } = await session.send("DOM.getBoxModel", { backendNodeId: next!.backendDOMNodeId! });
  const [left, top, , , right, bottom] = model.content;
  await page.mouse.click((left + right) / 2, (top + bottom) / 2);
  await expect.poll(() => gallery.evaluate((el) => el.scrollLeft)).toBeGreaterThan(200);
});
