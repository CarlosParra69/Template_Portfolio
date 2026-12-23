import { expect, test, type Page } from "@playwright/test";

const backdrop = (page: Page) =>
  page
    .locator(".glass")
    .first()
    .evaluate((el) => getComputedStyle(el).backdropFilter);

test("en Chrome el vidrio refracta con el filtro SVG", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-refraction", "true");
  await expect(page.locator("filter#liquid-glass")).toBeAttached();
  expect(await backdrop(page)).toContain("url(");
});

test("sin userAgentData usa el respaldo esmerilado", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, "userAgentData", { get: () => undefined, configurable: true });
  });
  await page.goto("/");
  const value = await backdrop(page);
  expect(value).toContain("blur(");
  expect(value).not.toContain("url(");
});

test("usa las tipografías del diseño", async ({ page }) => {
  await page.goto("/");
  const family = (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((el) => getComputedStyle(el).fontFamily);
  for (const selector of ["h1", "body", "header nav a", ".terminal-log"]) {
    expect(await family(selector), selector).toMatch(/^"?Ubuntu.?Sans.?Mono/i);
  }
  // La demo imita la aplicación real, que no usa letra de terminal.
  expect(await family(".demo-screen")).toMatch(/^system-ui/);
});

test("a 1024 px el menú del encabezado cabe en una línea", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/");
  const links = await page.locator("header nav:visible a").evaluateAll((items) =>
    items.map((item) => ({ top: Math.round(item.getBoundingClientRect().top), height: item.getBoundingClientRect().height })),
  );
  expect(new Set(links.map((link) => link.top)).size).toBe(1);
  for (const link of links) expect(link.height).toBeLessThan(40);
  const header = (await page.locator("header .glass").first().boundingBox())!;
  const last = (await page.locator("header .glass .icon-btn:visible").last().boundingBox())!;
  expect(last.x + last.width).toBeLessThanOrEqual(header.x + header.width);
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
  await page.goto("/");
  await page.addStyleTag({ content: "html { scroll-behavior: auto !important }" }); // desplazamiento instantáneo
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
