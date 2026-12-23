import { expect, test } from "@playwright/test";
import { profile } from "../lib/content";

for (const width of [360, 1366]) {
  test(`a ${width}px cada título se escribe letra por letra sin mover la página`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.clock.install({ time: new Date("2026-01-01T00:00:00") });
    await page.goto("/");
    await page.clock.pauseAt(new Date("2026-01-01T00:01:00"));

    const typed = page.getByTestId("typed-title");
    const line = typed.locator("..");
    const box = () => line.evaluate((el) => [el.getBoundingClientRect().height, el.scrollWidth - el.clientWidth]);
    const [height] = await box();
    const full = new Set<string>();
    let partial = false;
    for (let step = 0; step < 1500 && full.size < profile.titles.length; step++) {
      const text = (await typed.textContent()) ?? "";
      if (profile.titles.includes(text)) {
        full.add(text);
        expect(await box(), text).toEqual([height, 0]);
      } else if (text) {
        partial = true;
        expect(profile.titles.some((title) => title.startsWith(text)), text).toBe(true);
      }
      await page.clock.runFor(100);
    }
    expect([...full]).toEqual(profile.titles);
    expect(partial).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test("el lector de pantalla recibe el titular completo, no letra por letra", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#inicio .sr-only", { hasText: profile.headline })).toBeAttached();
  await expect(page.getByTestId("typed-title").locator("..")).toHaveAttribute("aria-hidden", "true");
});
