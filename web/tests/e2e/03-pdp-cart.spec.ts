import { test, expect } from "./fixtures/session";

test.describe("PDP · cart", () => {
  test("Scenario: Sthir PDP renders critical trust signals above the fold", async ({ page }) => {
    await page.goto("/en/men/premature-ejaculation/sthir");
    await expect(page.getByText(/AYUSH-licensed/i)).toBeVisible();
    await expect(page.getByText(/recommended by 4 of 5/i)).toBeVisible();
    await expect(page.getByText(/plain packaging/i)).toBeVisible();
    await expect(page.getByText(/WLNS RETAIL/i)).toBeVisible();
  });

  test("Scenario: User selects 30-day pack and sees correct price", async ({ page }) => {
    await page.goto("/en/men/premature-ejaculation/sthir");
    await page.getByRole("radio", { name: /30-day pack/i }).click();
    await expect(page.getByRole("button", { name: /add to cart/i })).toContainText("₹1,499");
  });

  test("Scenario: Add-to-cart routes to /cart with the line", async ({ page }) => {
    await page.goto("/en/men/premature-ejaculation/sthir");
    await page.getByRole("radio", { name: /30-day pack/i }).click();
    await page.getByRole("button", { name: /add to cart/i }).first().click();
    await expect(page).toHaveURL(/\/cart/);
    await expect(page.getByText(/sthir/i)).toBeVisible();
    await expect(page.getByText(/30-day pack/i)).toBeVisible();
  });

  test("Scenario: Sticky add-to-cart appears on mobile after scroll", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto("/en/men/premature-ejaculation/sthir");
    /** Initially the sticky bar is not visible */
    await expect(page.locator(".fixed.inset-x-0.bottom-0")).not.toBeVisible();
    /** After scrolling, it appears */
    await page.evaluate(() => window.scrollBy({ top: 800, left: 0 }));
    await expect(page.locator(".fixed.inset-x-0.bottom-0")).toBeVisible({ timeout: 3000 });
  });

  test("Scenario: Discreet packaging banner is non-dismissable on cart", async ({ page }) => {
    await page.goto("/en/men/premature-ejaculation/sthir");
    await page.getByRole("button", { name: /add to cart/i }).first().click();
    /** Banner present */
    await expect(page.getByText(/no logo\. no brand on the bill/i)).toBeVisible();
    /** No dismiss control */
    const banner = page.locator('[role="note"][aria-label*="Discreet"]');
    await expect(banner.locator("button")).toHaveCount(0);
  });
});
