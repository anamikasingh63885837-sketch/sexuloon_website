import { test, expect } from "./fixtures/session";

test.describe("Quiz · multi-step assessment", () => {
  test("Scenario: Anonymous user completes the PE flow and sees a recommendation", async ({ page }) => {
    /** Given an anonymous visitor on the quiz */
    await page.goto("/en/quiz");
    /** Then the browser tab title is generic per UX_IA §5.2 */
    await expect(page).toHaveTitle(/Health Assessment/);
    /** When they pick "Premature ejaculation" */
    await page.getByRole("button", { name: /premature ejaculation/i }).click();
    await page.getByRole("button", { name: /continue/i }).click();

    /** Then they progress through the symptom + lifestyle questions */
    for (let i = 0; i < 12; i++) {
      const buttons = page.locator('[role="radio"]');
      await buttons.first().click();
      const cont = page.getByRole("button", { name: /continue/i });
      if (!(await cont.isEnabled())) break;
      await cont.click();
    }

    /** Then the result page renders with a recommended protocol */
    await expect(page.getByText(/recommended protocol/i)).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole("link", { name: /talk to a doctor/i })).toBeVisible();
  });

  test("Scenario: Red-flag answers route to mandatory consult", async ({ page, trpc }) => {
    /** Given a user submitting answers with a cardiac red-flag */
    const submit = (await trpc("quiz.submit", {
      intent: "ed",
      answers: {
        intent: "ed",
        age: "41_50",
        ed_freq: "often",
        morning_erection: "rare",
        duration_months: "3_12",
        sleep: "5_6",
        alcohol: "occ",
        smoke: "no",
        stress: "high",
        screen_cardiac: "yes",
        screen_diabetes: "no",
        screen_meds: "no",
      },
    })) as { result: { data: { json: { redFlagged: boolean; recommendedProductSlug: string | null } } } };
    /** Then the response marks red-flag true */
    expect(submit.result.data.json.redFlagged).toBe(true);
    /** And no product is recommended */
    expect(submit.result.data.json.recommendedProductSlug).toBeNull();
  });

  test("Scenario: Quiz state persists across reload (localStorage)", async ({ page }) => {
    /** Given a partially completed quiz */
    await page.goto("/en/quiz");
    await page.getByRole("button", { name: /low stamina/i }).click();
    await page.getByRole("button", { name: /continue/i }).click();
    /** When the user reloads */
    await page.reload();
    /** Then they resume on or after step 2, not step 1 */
    await expect(page.getByText(/step\s+\d+\s+of/i)).toBeVisible();
    const text = await page.locator('[role="progressbar"]').getAttribute("aria-valuenow");
    expect(Number(text)).toBeGreaterThanOrEqual(13); // ≥ step 2 of N
  });

  test("Scenario: Resume token gives access without login", async ({ trpc }) => {
    /** Given a user who completed the quiz with a phone-saved resume */
    const submit = (await trpc("quiz.submit", {
      intent: "stamina",
      answers: { intent: "stamina", age: "31_40", sleep: "7_8", alcohol: "none", smoke: "no", stress: "low", screen_cardiac: "no", screen_diabetes: "no", screen_meds: "no", duration_months: "1_3" },
    })) as { result: { data: { json: { resumeToken: string } } } };
    const token = submit.result.data.json.resumeToken;
    /** When they fetch the result anonymously */
    const fetch = (await trpc("quiz.resume", { token })) as { result: { data: { json: { intent: string } | null } } };
    /** Then the response is theirs */
    expect(fetch.result.data.json?.intent).toBe("stamina");
  });
});
