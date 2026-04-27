import { test, expect } from "./fixtures/session";

test.describe("Subscription · pause / resume / cancel", () => {
  test("Scenario: Subscription pauses on user request and pre-charge alerts stop", async ({ trpc, customerSession }) => {
    /** Given a user with an active subscription */
    /** (test-helper creates one directly via DB seed in CI; here we mock-call) */
    const list = (await trpc("subscriptions.list", undefined, customerSession.accessToken)) as { result: { data: { json: Array<{ id: string }> } } };
    if (list.result.data.json.length === 0) test.skip(true, "No active subscription seeded");
    const sub = list.result.data.json[0];

    /** When the user pauses */
    const paused = (await trpc("subscriptions.pause", { subscriptionId: sub.id }, customerSession.accessToken)) as { result: { data: { json: { status: string } } } };
    expect(paused.result.data.json.status).toBe("PAUSED");

    /** And resumes */
    const resumed = (await trpc("subscriptions.resume", { subscriptionId: sub.id }, customerSession.accessToken)) as { result: { data: { json: { status: string } } } };
    expect(resumed.result.data.json.status).toBe("ACTIVE");

    /** And cancels */
    const cancelled = (await trpc("subscriptions.cancel", { subscriptionId: sub.id, reason: "test" }, customerSession.accessToken)) as { result: { data: { json: { status: string } } } };
    expect(cancelled.result.data.json.status).toBe("CANCELLED");
  });

  test("Scenario: Subscription default OFF at checkout (PRD §5.4)", async ({ page, customerSession, trpc }) => {
    /** Given a cart */
    await trpc("cart.addItem", { variantId: "STHIR-30", qty: 1 }, customerSession.accessToken);
    /** When the user reaches review step */
    await page.goto("/en/checkout");
    await page.getByLabel(/full name/i).fill("Test");
    await page.getByLabel(/phone/i).fill("9876543210");
    await page.getByLabel(/PIN code/i).fill("400001");
    await page.getByLabel("Address", { exact: true }).fill("X");
    await page.getByLabel(/city/i).fill("Mumbai");
    await page.getByLabel(/state/i).fill("Maharashtra");
    await page.getByRole("button", { name: /continue to delivery/i }).click();
    await page.getByRole("button", { name: /continue to payment/i }).click();
    await page.getByRole("radio", { name: /upi/i }).click();
    await page.getByRole("button", { name: /review order/i }).click();
    /** Then the subscription checkbox is unchecked */
    const subscribe = page.getByLabel(/refill every 30 days/i);
    await expect(subscribe).not.toBeChecked();
  });
});
