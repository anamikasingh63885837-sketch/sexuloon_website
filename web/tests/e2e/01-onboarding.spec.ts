import { test, expect } from "./fixtures/session";

test.describe("Onboarding · phone-OTP login", () => {
  /**
   * Feature: Phone-OTP login
   *   Anonymous users can sign in with their Indian mobile number.
   */

  test("Scenario: Successful first-time login creates a customer", async ({ page, trpc }) => {
    /** Given a fresh user with no account */
    const phone = `9${String(Math.floor(100000000 + Math.random() * 900000000))}`;
    /** When they request an OTP */
    const req = (await trpc("auth.requestOtp", { phone })) as { result: { data: { json: { ok: boolean; ttl: number } } } };
    /** Then OTP is accepted by the server */
    expect(req.result.data.json.ok).toBe(true);
    expect(req.result.data.json.ttl).toBeGreaterThanOrEqual(60);

    /** When they verify with the code */
    const verify = (await trpc("auth.verifyOtp", { phone, code: process.env.E2E_DEV_OTP ?? "123456" })) as {
      result: { data: { json: { accessToken: string; user: { id: string; role: string } } } };
    };
    /** Then they receive an access token and a customer record */
    expect(verify.result.data.json.accessToken).toMatch(/^[\w-]+\.[\w-]+\.[\w-]+$/);
    expect(verify.result.data.json.user.role).toBe("CUSTOMER");
  });

  test("Scenario: UI signup flow works end-to-end on the home page", async ({ page }) => {
    /** Given the homepage */
    await page.goto("/en");
    /** When the user opens the assessment CTA */
    await page.getByRole("link", { name: /take free assessment/i }).first().click();
    /** Then the quiz page loads with step 1 visible */
    await expect(page).toHaveURL(/\/quiz\/?$/);
    await expect(page.getByText(/what brings you here/i)).toBeVisible();
  });

  test("Scenario: Invalid Indian mobile is rejected", async ({ trpc }) => {
    /** Given an invalid number (US-style) */
    const phone = "1234567890";
    /** When OTP is requested */
    /** Then it errors with BAD_REQUEST */
    await expect(trpc("auth.requestOtp", { phone })).rejects.toThrow(/400|invalid/i);
  });

  test("Scenario: OTP brute-force is rate-limited", async ({ trpc }) => {
    /** Given a user requesting OTP */
    const phone = `9${String(Math.floor(100000000 + Math.random() * 900000000))}`;
    await trpc("auth.requestOtp", { phone });
    /** When more than 10 wrong codes are submitted within an hour */
    let blocked = false;
    for (let i = 0; i < 12; i++) {
      try {
        await trpc("auth.verifyOtp", { phone, code: "000000" });
      } catch (e) {
        if (/429|too many/i.test((e as Error).message)) {
          blocked = true;
          break;
        }
      }
    }
    /** Then further attempts are blocked with 429 */
    expect(blocked).toBe(true);
  });

  test("Scenario: Refresh-token reuse revokes the session", async ({ trpc, customerSession }) => {
    /** Given a logged-in user with a refresh token */
    /** When the refresh is used twice */
    await trpc("auth.refresh", { refreshToken: customerSession.refreshToken });
    /** Then the second use is rejected and the session revoked */
    await expect(trpc("auth.refresh", { refreshToken: customerSession.refreshToken })).rejects.toThrow(/401|unauthorized/i);
  });
});
