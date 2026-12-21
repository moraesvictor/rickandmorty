import { expect, test } from "./fixtures";

test.describe("other locations", () => {
  test("lists only the locations that are not planets as cards", async ({ page }) => {
    await page.goto("/locations/others");

    await expect(page).toHaveTitle(/^Other locations/);
    await expect(page.getByRole("heading", { name: "Other locations", level: 1 })).toBeVisible();
    await expect(page.getByRole("status")).toHaveText("3 locations found");
    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(3);
    await expect(page.getByRole("heading", { name: "Citadel of Ricks", level: 2 })).toBeVisible();
    await expect(page.getByText("Space station · Unknown dimension")).toBeVisible();
    await expect(page.getByText("Dream · Dimension C-137")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Earth (C-137)" })).toHaveCount(0);
  });

  test("shows the error state when the api fails", async ({ page }) => {
    await page.route("https://rickandmortyapi.com/api/location/**", (route) =>
      route.fulfill({ status: 400, json: {}, headers: { "access-control-allow-origin": "*" } })
    );
    await page.goto("/locations/others");

    await expect(page.getByRole("alert").filter({ hasText: "Try again" })).toContainText(
      "We couldn't load the locations. Check your connection and try again."
    );
  });
});
