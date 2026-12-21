import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";
import type { Page } from "@playwright/test";

const seriousViolations = async (page: Page) => {
  const results = await new AxeBuilder({ page }).analyze();
  return results.violations
    .filter((violation) => violation.impact === "serious" || violation.impact === "critical")
    .map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map((node) => node.target.join(" ")) }));
};

const contrastViolations = async (page: Page) => {
  const results = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
  return results.violations.flatMap(({ nodes }) => nodes.map((node) => node.target.join(" ")));
};

const pages = [
  { path: "/", ready: (page: Page) => page.getByRole("link", { name: "Rick Sanchez Alive" }) },
  { path: "/character/1", ready: (page: Page) => page.getByRole("heading", { name: "Rick Sanchez", level: 1 }) },
  {
    path: "/locations/planets",
    ready: (page: Page) => page.getByRole("heading", { name: "Earth (C-137)", level: 2 }),
  },
  {
    path: "/locations/planets/1",
    ready: (page: Page) => page.getByRole("heading", { name: "Earth (C-137)", level: 1 }),
  },
  {
    path: "/locations/others",
    ready: (page: Page) => page.getByRole("heading", { name: "Citadel of Ricks", level: 2 }),
  },
];

const viewports = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];

test.describe("accessibility", () => {
  for (const viewport of viewports) {
    test.describe(`${viewport.width}px`, () => {
      test.use({ viewport });

      for (const { path, ready } of pages) {
        test(`${path} has no serious or critical violations`, async ({ page }) => {
          await page.goto(path);
          await expect(ready(page)).toBeVisible();

          expect(await seriousViolations(page)).toEqual([]);
          expect(await contrastViolations(page)).toEqual([]);
        });
      }
    });
  }
});
