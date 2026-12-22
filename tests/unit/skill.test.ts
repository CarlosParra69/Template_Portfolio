import { existsSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";

const skill = () => readFileSync(".claude/skills/portfolio-design/SKILL.md", "utf8");

test("el frontmatter cumple las reglas de nombre", () => {
  expect(skill()).toMatch(/^---\r?\nname: portfolio-design\r?\ndescription: Use when /);
});

// Una skill que apunta a archivos o colores viejos guía mal: esta prueba lo impide.
test("la skill nombra archivos que existen", () => {
  const paths = skill().match(/(?:app|components|lib|tests|e2e)\/[\w./-]+\.\w+/g) ?? [];
  expect(paths.length).toBeGreaterThan(5);
  for (const path of paths) expect(existsSync(path), path).toBe(true);
});

test("los colores de la skill son los del CSS", () => {
  const css = readFileSync("app/globals.css", "utf8").toLowerCase();
  const colors = skill().toLowerCase().match(/#[0-9a-f]{6}/g) ?? [];
  expect(colors.length).toBeGreaterThanOrEqual(7);
  for (const color of colors) expect(css).toContain(color);
});
