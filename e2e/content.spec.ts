import { existsSync, readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { profile, projects, sgdis } from "../lib/content";

// Los nombres y cifras privados viven fuera de git, para que la propia prueba no los publique.
const privateTerms = existsSync("docs/terminos-privados.txt")
  ? readFileSync("docs/terminos-privados.txt", "utf8").split(/\r?\n/).filter(Boolean)
  : [];
const forbidden = new RegExp(
  ["ingeniero", "busco trabajo", ...privateTerms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))].join("|"),
  "i",
);

test("enlaces de contacto, CV, título y proyectos presentes", async ({ page }) => {
  await page.goto("/");
  const hrefs = [
    `mailto:${profile.email}`,
    profile.whatsappUrl,
    profile.linkedinUrl,
    ...profile.githubUrls,
    profile.cvPath,
    profile.diplomaPath,
    projects.placementTest.liveUrl,
    projects.foundation.liveUrl,
    projects.hiring.liveUrl,
    sgdis.repoUrl,
  ];
  for (const href of hrefs) {
    await expect(page.locator(`a[href="${href}"]`).first(), href).toBeAttached();
  }
});

test("no enlaza el código del modelo de IA", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href*="ai-prediction-model"]')).toHaveCount(0);
});

test("el CV y el título responden 200", async ({ request }) => {
  for (const path of [profile.cvPath, profile.diplomaPath]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test("el pie firma solo con el nombre y el año", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("footer")).toHaveText(`${profile.name}, 2026.`);
});

test("la foto y el título cargan", async ({ page }) => {
  await page.goto("/");
  const images = page.locator("main img");
  expect(await images.count()).toBeGreaterThanOrEqual(2);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth), {
        message: (await image.getAttribute("alt")) ?? "",
      })
      .toBeGreaterThan(0);
  }
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("titular, experiencia y CV visibles", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText(profile.titles[0], { exact: true }).first()).toBeVisible();
    await expect(page.getByText("Immiland Canada").first()).toBeVisible();
    await expect(page.locator(`a[href="${profile.cvPath}"]`).first()).toBeVisible();
  });
});

async function overflowing(page: Page, width: number) {
  return page.evaluate(
    (limit) =>
      [...document.querySelectorAll("h1,h2,h3,p,li,a,button,input")]
        .filter((el) => !el.closest("[data-scroller]"))
        .filter((el) => {
          const box = el.getBoundingClientRect();
          return box.width > 0 && box.right > limit + 1;
        })
        .map((el) => el.textContent?.trim().slice(0, 40)),
    width,
  );
}

for (const width of [360, 390, 820, 1024, 1440]) {
  test(`sin scroll horizontal a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    expect(await overflowing(page, width)).toEqual([]);
  });
}

for (const viewport of [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
]) {
  test(`lo esencial se ve sin desplazarse a ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const hero = page.locator("#inicio");
    await expect(hero.getByRole("heading", { level: 1 })).toBeInViewport({ ratio: 0.99 });
    await expect(hero.getByTestId("typed-title")).toBeInViewport({ ratio: 0.99 });
    await expect(hero.getByText(profile.location).first()).toBeInViewport({ ratio: 0.99 });
    await expect(hero.locator(`a[href="${profile.cvPath}"]`).first()).toBeInViewport({ ratio: 0.99 });
  });
}

test("no publica términos ni nombres prohibidos", async ({ page }) => {
  await page.goto("/");
  const text = await page.evaluate(() => {
    const clone = document.body.cloneNode(true) as HTMLElement;
    clone.querySelectorAll("script, style").forEach((node) => node.remove());
    const attributes = [...clone.querySelectorAll("[alt], [aria-label], [title]")].map((el) =>
      [el.getAttribute("alt"), el.getAttribute("aria-label"), el.getAttribute("title")].join(" "),
    );
    return `${clone.textContent} ${attributes.join(" ")} ${document.title}`;
  });
  expect(text).not.toMatch(forbidden);
});
