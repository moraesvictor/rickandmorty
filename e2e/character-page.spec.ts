import { expect, test } from "./fixtures";

test.describe("character page", () => {
  test("shows not found for a malformed id without calling the API", async ({ page }) => {
    const response = await page.goto("/character/not-a-number");

    expect(response?.status()).toBe(404);

    await expect(page.getByRole("heading", { name: "Character not found" })).toBeVisible();
    await page.getByRole("link", { name: "Back to Characters" }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test.describe("real API", () => {
    test.describe.configure({ retries: 2 });

    test("opens the character page from a card", async ({ page }) => {
      await page.goto("/");

      await page.getByRole("link", { name: "Rick Sanchez Alive" }).click();

      await expect(page).toHaveURL(/\/character\/1$/);
      await expect(page.getByRole("heading", { name: "Rick Sanchez", level: 1 })).toBeVisible();
    });

    test("shows the not found screen for an id that does not exist", async ({ page }) => {
      const response = await page.goto("/character/99999");

      expect(response?.status()).toBe(404);

      await expect(page.getByRole("heading", { name: "Character not found" })).toBeVisible();
    });
  });
});
