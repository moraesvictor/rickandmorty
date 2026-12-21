import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";
import type { Page } from "@playwright/test";

const seriousViolations = async (page: Page) => {
  const results = await new AxeBuilder({ page }).analyze();
  return results.violations
    .filter((violation) => violation.impact === "serious" || violation.impact === "critical")
    .map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map((node) => node.target.join(" ")) }));
};

test.describe("accessibility", () => {
  test("home has no serious or critical violations", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Rick Sanchez Alive" })).toBeVisible();

    expect(await seriousViolations(page)).toEqual([]);
  });

  test("planets has no serious or critical violations", async ({ page }) => {
    await page.goto("/locations/planets");
    await expect(page.getByRole("heading", { name: "Earth (C-137)", level: 2 })).toBeVisible();

    expect(await seriousViolations(page)).toEqual([]);
  });

  test("other locations has no serious or critical violations", async ({ page }) => {
    await page.goto("/locations/others");
    await expect(page.getByRole("heading", { name: "Citadel of Ricks", level: 2 })).toBeVisible();

    expect(await seriousViolations(page)).toEqual([]);
  });
});
