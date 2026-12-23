import { expect, test } from "@playwright/test";
import { agentRules, ui } from "../lib/content";
import { techniques } from "../lib/techniques";

test("Enter abre la ficha, Escape la cierra y el foco vuelve al botón", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: `${ui.howItWorks} ${techniques.terminal.name}` });
  await button.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: techniques.terminal.name });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText(techniques.terminal.source);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
});

test("cada efecto tiene su ficha con código y soporte del navegador", async ({ page }) => {
  await page.goto("/");
  const supports = [ui.supportYes, ui.supportPartial, ui.supportNo];
  for (const technique of Object.values(techniques)) {
    await page.getByRole("button", { name: `${ui.howItWorks} ${technique.name}` }).click();
    const dialog = page.getByRole("dialog", { name: technique.name });
    await expect(dialog).toContainText(technique.how);
    await expect(dialog).toContainText(new RegExp(`${ui.techniqueSupport}: (${supports.join("|")})`));
    await dialog.getByRole("button", { name: ui.close }).click();
    await expect(dialog).toBeHidden();
  }
});

test("la sección de agentes ya no trae el aviso ni la lista de efectos", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#agentes");
  await expect(section.locator("button")).toHaveCount(0);
  await expect(section).not.toContainText("Claude Code");
});

test("las recomendaciones se muestran como un archivo", async ({ page }) => {
  await page.goto("/");
  const file = page.getByRole("figure", { name: ui.agentRulesFile });
  await expect(file.getByRole("listitem")).toHaveCount(agentRules.length);
});
