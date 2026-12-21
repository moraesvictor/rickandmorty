import type { Locator, Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const WHITE = "rgb(255, 255, 255)";

const color = (locator: Locator) => locator.evaluate((element) => getComputedStyle(element).color);

const colorsByScheme = async (page: Page, locator: Locator) => {
  await page.emulateMedia({ colorScheme: "light" });
  const light = await color(locator);
  await page.emulateMedia({ colorScheme: "dark" });
  const dark = await color(locator);
  return { light, dark };
};

test.describe("dark color scheme keeps the light theme", () => {
  test.use({ colorScheme: "dark" });

  test("characters list", async ({ page }) => {
    await page.goto("/");

    const heading = page.getByRole("heading", { name: "Characters", level: 1 });
    const cardName = page.getByRole("link", { name: "Rick Sanchez Alive" }).getByText("Rick Sanchez");
    await expect(cardName).toBeVisible();

    for (const locator of [heading, cardName]) {
      const { light, dark } = await colorsByScheme(page, locator);
      expect(dark).not.toBe(WHITE);
      expect(dark).toBe(light);
    }
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe("light");
  });

  test.describe("real API", () => {
    test.describe.configure({ retries: 2 });

    test("character page", async ({ page }) => {
      await page.goto("/character/1");

      const name = page.getByRole("heading", { name: "Rick Sanchez", level: 1 });
      await expect(name).toBeVisible();

      const { light, dark } = await colorsByScheme(page, name);
      expect(dark).not.toBe(WHITE);
      expect(dark).toBe(light);
    });
  });
});
