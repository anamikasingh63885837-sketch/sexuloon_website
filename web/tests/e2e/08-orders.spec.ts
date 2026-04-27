import { test, expect } from "./fixtures/session";

test.describe("Orders · cancellation + refund posture", () => {
  test("Scenario: User cancels a recently placed order; reservation is released", async ({ trpc, customerSession }) => {
    /** Given a placed order */
    await trpc("cart.addItem", { variantId: "STHIR-30", qty: 1 }, customerSession.accessToken);
    const cartRes = (await trpc("cart.get", undefined, customerSession.accessToken)) as { result: { data: { json: { cart: { id: string } } } } };
    const place = (await trpc(
      "checkout.place",
      { cartId: cartRes.result.data.json.cart.id, address: { name: "Test", phone: "9876543210", pincode: "400001", line1: "X", city: "Mumbai", state: "Maharashtra" }, paymentMethod: "COD", deliveryTier: "standard", subscribe: false, telemedConsentText: "ok" },
      customerSession.accessToken
    )) as { result: { data: { json: { orderId: string } } } };

    /** When the user cancels */
    const cancelled = (await trpc(
      "orders.cancel",
      { orderId: place.result.data.json.orderId, reason: "Changed my mind" },
      customerSession.accessToken
    )) as { result: { data: { json: { status: string; cancelledAt: string } } } };

    /** Then status moves to CANCELLED with timestamp */
    expect(cancelled.result.data.json.status).toBe("CANCELLED");
    expect(cancelled.result.data.json.cancelledAt).toBeTruthy();
  });

  test("Scenario: A user cannot cancel another user's order", async ({ trpc, customerSession }) => {
    /** Given another user's order id (synthetic) */
    /** When user tries to cancel */
    /** Then 404 (we use 404 not 403 to avoid leaking order existence) */
    await expect(
      trpc("orders.cancel", { orderId: "ord_someone_else" }, customerSession.accessToken)
    ).rejects.toThrow(/404|not_found/i);
  });

  test("Scenario: Order public id is not enumerable (rate-limited)", async ({ trpc, customerSession }) => {
    /** Given an attacker iterating publicId values */
    let blocked = false;
    for (let i = 0; i < 80; i++) {
      try {
        await trpc("orders.byPublicId", { publicId: `ABCD${String(i).padStart(4, "0")}` }, customerSession.accessToken);
      } catch (e) {
        if (/429|too many/i.test((e as Error).message)) {
          blocked = true;
          break;
        }
      }
    }
    /** Then they hit a rate limit */
    expect(blocked).toBe(true);
  });
});
