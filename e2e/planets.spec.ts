import { expect, test } from "./fixtures";

test.describe("planets", () => {
  test("lists planets and filters them by name", async ({ page }) => {
    await page.goto("/locations/planets");

    await expect(page.getByRole("heading", { name: "Planets", level: 1 })).toBeVisible();
    await expect(page.getByRole("status")).toHaveText("4 planets found");
    await expect(page.getByRole("heading", { name: "Abadango", level: 2 })).toBeVisible();
    await expect(page.getByText("Unknown dimension · 1 resident")).toBeVisible();

    await page.getByLabel("Search planets by name").fill("earth");

    await expect(page).toHaveURL(/\?name=earth$/);
    await expect(page.getByRole("status")).toHaveText("2 planets found");
    await expect(page.getByRole("heading", { name: "Earth (C-137)", level: 2 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Abadango", level: 2 })).toHaveCount(0);

    await page.getByLabel("Search planets by name").fill("abadango");

    await expect(page).toHaveURL(/\?name=abadango$/);
    await expect(page.getByRole("status")).toHaveText("1 planet found");
  });

  test("shows the empty state when nothing matches", async ({ page }) => {
    await page.goto("/locations/planets");
    await expect(page.getByRole("status")).toHaveText("4 planets found");

    await page.getByLabel("Search planets by name").fill("zzz");

    await expect(page).toHaveURL(/\?name=zzz$/);
    await expect(page.getByRole("status")).toHaveText("No planets found for “zzz”.");
  });
});
