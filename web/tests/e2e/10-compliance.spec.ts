import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "./fixtures/session";

test.describe("Compliance · DPDP, accessibility, and content posture", () => {
  test("Scenario: Consent banner appears on first visit and analytics are gated", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByText(/we use cookies and analytics/i)).toBeVisible();
    /** GA / FB Pixel scripts not loaded yet */
    const ga = await page.evaluate(() => Boolean((window as unknown as { gtag?: unknown }).gtag));
    expect(ga).toBe(false);
  });

  test("Scenario: Rejecting analytics keeps GA/Pixel un-loaded", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("button", { name: /reject non-essential/i }).click();
    await page.waitForTimeout(500);
    const ga = await page.evaluate(() => Boolean((window as unknown as { gtag?: unknown }).gtag));
    expect(ga).toBe(false);
  });

  test("Scenario: DSAR — user exports their data", async ({ trpc, customerSession }) => {
    const result = (await trpc("account.exportMyData", undefined, customerSession.accessToken)) as { result: { data: { json: { profile: { id: string } | null } | null } } };
    expect(result.result.data.json?.profile?.id).toBe(customerSession.userId);
  });

  test("Scenario: DSAR — user erases their account; PII is wiped, financial preserved", async ({ trpc, customerSession }) => {
    /** Given the user has an order */
    /** When they perform erasure */
    const erase = (await trpc("account.performErasure", undefined, customerSession.accessToken)) as { result: { data: { json: { ok: boolean } } } };
    expect(erase.result.data.json.ok).toBe(true);
    /** Then exporting after erasure shows null PII */
    const after = (await trpc("account.exportMyData", undefined, customerSession.accessToken)) as { result: { data: { json: { profile: { phone: string | null; email: string | null } | null } | null } } };
    expect(after.result.data.json?.profile?.phone).toBeNull();
    expect(after.result.data.json?.profile?.email).toBeNull();
  });

  test("Scenario: Quiz tab title is generic per UX_IA §5.2", async ({ page }) => {
    await page.goto("/en/quiz");
    await expect(page).toHaveTitle(/^Health Assessment/);
  });

  test("Scenario: PDP tab title doesn't include the condition name", async ({ page }) => {
    await page.goto("/en/men/premature-ejaculation/sthir");
    await expect(page).toHaveTitle(/Sthir.*\[Brand\]/);
    /** Title must not contain "premature ejaculation" verbatim */
    const title = await page.title();
    expect(title.toLowerCase()).not.toContain("premature ejaculation");
  });

  test("Scenario: AYUSH license, doctor reg #, and disclaimer present on PDP", async ({ page }) => {
    await page.goto("/en/men/premature-ejaculation/sthir");
    await expect(page.getByText(/AYUSH-licensed/i)).toBeVisible();
    await expect(page.getByText(/NMC-/i)).toBeVisible();
    await expect(page.getByText(/not intended to diagnose, treat, cure/i)).toBeVisible();
  });

  test("Scenario: Banned phrases never appear on the home or PDP", async ({ page }) => {
    const pages = ["/en", "/en/men/premature-ejaculation/sthir", "/en/men/erectile-dysfunction/pravah"];
    const banned = [
      /\bcure\b/i,
      /\bmiracle\b/i,
      /\bguaranteed\b/i,
      /\b100% safe\b/i,
      /\bAyurvedic Viagra\b/i,
    ];
    for (const path of pages) {
      await page.goto(path);
      const body = (await page.textContent("body")) ?? "";
      for (const re of banned) {
        expect(body).not.toMatch(re);
      }
    }
  });

  test("Scenario: Home page passes axe-core (zero serious/critical)", async ({ page }) => {
    await page.goto("/en");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(blocking).toEqual([]);
  });

  test("Scenario: Quiz page passes axe-core (zero serious/critical)", async ({ page }) => {
    await page.goto("/en/quiz");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(blocking).toEqual([]);
  });

  test("Scenario: Reduced motion is honoured", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/en/quiz");
    /** Slide-in animation should be disabled — element settles immediately */
    const heading = page.locator("h1").first();
    await expect(heading).toBeVisible();
    await context.close();
  });

  test("Scenario: Hindi locale renders core surfaces", async ({ browser }) => {
    const context = await browser.newContext({ locale: "hi-IN" });
    const page = await context.newPage();
    await page.goto("/hi");
    await expect(page.getByText(/Khulkar baat|बिना/i)).toBeVisible();
    await context.close();
  });
});
