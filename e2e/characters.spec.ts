import { expect, test } from "./fixtures";

test.describe("characters", () => {
  test("lists the first page of characters", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: "Characters", level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Rick Sanchez Alive" })).toHaveAttribute("href", "/character/1");
    await expect(page.locator('a[href^="/character/"]')).toHaveCount(20);
  });

  test("search by name updates the list and the url", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href^="/character/"]')).toHaveCount(20);

    await page.getByLabel("Search by name").fill("smith");

    await expect(page).toHaveURL(/\?name=smith$/);
    await expect(page.locator('a[href^="/character/"]')).toHaveCount(4);
    await expect(page.getByRole("link", { name: "Morty Smith Alive" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Rick Sanchez Alive" })).toHaveCount(0);

    await page.getByLabel("Search by name").fill("nobody");
    await expect(page.getByRole("status")).toHaveText('No characters found for "nobody"');
  });

  test("status filter updates the url and the list", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href^="/character/"]')).toHaveCount(20);

    const status = page.getByRole("group", { name: "Status" });
    await status.getByText("Dead").click();

    await expect(page).toHaveURL(/\?status=dead$/);
    await expect(status.getByRole("radio", { name: "Dead" })).toBeChecked();
    await expect(page.getByRole("link", { name: "Adjudicator Rick Dead" })).toBeVisible();
    await expect(page.locator('a[href^="/character/"]').filter({ hasNotText: "Dead" })).toHaveCount(0);

    await status.getByText("All").click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('a[href^="/character/"]')).toHaveCount(20);
  });

  test("paginates through the results", async ({ page }) => {
    await page.goto("/");
    const pagination = page.getByRole("navigation", { name: "Pagination" });
    await expect(pagination.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");

    await pagination.getByRole("button", { name: "Next page" }).click();

    await expect(page).toHaveURL(/\?page=2$/);
    await expect(pagination.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("link", { name: /^Test Subject 13 / })).toBeVisible();
    await expect(page.getByRole("link", { name: "Rick Sanchez Alive" })).toHaveCount(0);

    await pagination.getByRole("button", { name: "Last page" }).click();
    await expect(page).toHaveURL(/\?page=3$/);
    await expect(page.locator('a[href^="/character/"]')).toHaveCount(5);
    await expect(pagination.getByRole("button", { name: "Next page" })).toBeDisabled();
  });

  test("restores filters from the url", async ({ page }) => {
    await page.goto("/?name=rick&status=dead");

    await expect(page.getByLabel("Search by name")).toHaveValue("rick");
    await expect(page.getByRole("group", { name: "Status" }).getByRole("radio", { name: "Dead" })).toBeChecked();
    await expect(page.locator('a[href^="/character/"]')).toHaveCount(1);
    await expect(page.getByRole("link", { name: "Adjudicator Rick Dead" })).toBeVisible();
  });

  test("shows an error with a retry when the API fails", async ({ page }) => {
    let fail = true;
    await page.route(
      (url) => url.hostname === "rickandmortyapi.com" && url.pathname === "/api/character",
      (route) =>
        fail ? route.fulfill({ status: 500, headers: { "access-control-allow-origin": "*" } }) : route.fallback()
    );
    await page.clock.install();
    await page.goto("/");

    const alert = page.getByRole("alert").filter({ hasText: "couldn't load the characters" });
    await expect(async () => {
      await page.clock.runFor(10_000);
      await expect(alert).toBeVisible({ timeout: 500 });
    }).toPass();

    fail = false;
    await alert.getByRole("button", { name: "Try again" }).click();
    await expect(page.getByRole("link", { name: "Rick Sanchez Alive" })).toBeVisible();
  });
});
