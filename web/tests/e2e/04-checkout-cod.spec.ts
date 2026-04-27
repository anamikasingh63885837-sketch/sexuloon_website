import { test, expect } from "./fixtures/session";

test.describe("Checkout · Cash on Delivery", () => {
  test.beforeEach(async ({ page, customerSession }) => {
    /** Authenticate via storage so we don't go through OTP UI on every test */
    await page.context().addInitScript((token) => {
      window.localStorage.setItem("brand-auth-access", token as string);
    }, customerSession.accessToken);
  });

  test("Scenario: COD checkout adds ₹49 fee surfaced upfront", async ({ page, trpc, customerSession }) => {
    /** Given items in cart */
    await trpc(
      "cart.addItem",
      { variantId: "STHIR-30", qty: 1 },
      customerSession.accessToken
    );

    /** When the user goes to checkout, completes address, picks COD */
    await page.goto("/en/checkout");
    await page.getByLabel(/full name/i).fill("Test User");
    await page.getByLabel(/phone/i).fill("9876543210");
    await page.getByLabel(/PIN code/i).fill("400001");
    await page.getByLabel("Address", { exact: true }).fill("221B Baker Street");
    await page.getByLabel(/city/i).fill("Mumbai");
    await page.getByLabel(/state/i).fill("Maharashtra");
    await page.getByRole("button", { name: /continue to delivery/i }).click();

    await page.getByRole("radio", { name: /standard/i }).click();
    await page.getByRole("button", { name: /continue to payment/i }).click();

    await page.getByRole("radio", { name: /cash on delivery/i }).click();
    /** Then the COD fee is visible right next to the option */
    await expect(page.getByText(/\+\s*₹49\s*handling fee/i)).toBeVisible();
    await expect(page.getByText(/COD slip won't show product details/i)).toBeVisible();

    await page.getByRole("button", { name: /review order/i }).click();
    await expect(page.getByText(/will appear on your bank statement.*WLNS RETAIL/i)).toBeVisible();
  });

  test("Scenario: COD blocked on a non-serviceable pincode", async ({ page, customerSession, trpc }) => {
    await trpc("cart.addItem", { variantId: "STHIR-30", qty: 1 }, customerSession.accessToken);
    await page.goto("/en/checkout");
    await page.getByLabel(/PIN code/i).fill("000001");
    /** Inline error appears within 500ms */
    await expect(page.getByText(/not yet serviced/i)).toBeVisible({ timeout: 1000 });
  });

  test("Scenario: Pincode-serviceability message is positive on a known pincode", async ({ page, customerSession, trpc }) => {
    await trpc("cart.addItem", { variantId: "STHIR-30", qty: 1 }, customerSession.accessToken);
    await page.goto("/en/checkout");
    await page.getByLabel(/PIN code/i).fill("560001");
    await expect(page.getByText(/we deliver here in 3-5 days/i)).toBeVisible();
  });

  test("Scenario: Telemed + DPDP consent text is captured at checkout", async ({ page, customerSession, trpc }) => {
    await trpc("cart.addItem", { variantId: "STHIR-30", qty: 1 }, customerSession.accessToken);
    await page.goto("/en/checkout");
    /** Walk to review */
    await page.getByLabel(/full name/i).fill("Test User");
    await page.getByLabel(/phone/i).fill("9876543210");
    await page.getByLabel(/PIN code/i).fill("400001");
    await page.getByLabel("Address", { exact: true }).fill("221B Baker Street");
    await page.getByLabel(/city/i).fill("Mumbai");
    await page.getByLabel(/state/i).fill("Maharashtra");
    await page.getByRole("button", { name: /continue to delivery/i }).click();
    await page.getByRole("button", { name: /continue to payment/i }).click();
    await page.getByRole("radio", { name: /cash on delivery/i }).click();
    await page.getByRole("button", { name: /review order/i }).click();

    /** Compliance microcopy is visible per PRD §5.4 */
    await expect(page.getByText(/Ayurvedic proprietary medicine/i)).toBeVisible();
    await expect(page.getByText(/Telemedicine consent and Privacy notice/i)).toBeVisible();
  });
});
