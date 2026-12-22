import { expect, test } from "@playwright/test";

test("muestra nombre y titular sin errores de consola", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Carlos Parra");
  await expect(
    page.getByText("Desarrollador Full Stack · Programación agéntica y supervisión de agentes de IA").first(),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
