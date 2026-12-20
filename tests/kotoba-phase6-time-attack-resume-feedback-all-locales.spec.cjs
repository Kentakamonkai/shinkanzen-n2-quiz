const { test, expect } = require("@playwright/test");
const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    if (!localStorage.getItem("n2-player-profile-v1")) localStorage.setItem("n2-player-profile-v1", JSON.stringify({ name: "KOToba Phase 6 QA", avatarId: 100, avatarCatalogVersion: "2026-12-new-gen-v1", xp: 0, xpByDay: {}, completed: [], earned: [], title: "Débutant", setupComplete: true }));
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
}

test("Time Attack restores the active N2 extra question and its own feedback in all 11 locales", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(locales => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const index = bank.findIndex(question => String(question.id || "").startsWith("n2-extra-") && Array.isArray(question.choices) && question.choices.length > 1 && Number.isInteger(question.answer) && locales.every(locale => typeof question.translations?.[locale] === "string" && question.translations[locale].trim()));
    if (index < 0) throw new Error("No real N2 extra question has all 11 translations for Time Attack resume");
    const question = bank[index];
    return { index, id: question.id, prompt: question.prompt, answer: question.answer, translations: Object.fromEntries(locales.map(locale => [locale, question.translations[locale]])) };
  }, locales);

  for (const locale of locales) {
    await page.evaluate(({ locale, index }) => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) throw new Error("Could not switch application locale to " + locale);
      localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", "[]");
      window.ACTIVE_QUIZ_DATA = window.GRAMMAR_QUIZ_DATA;
      window.startSession("timed", [index], 1);
    }, { locale, index: fixture.index });
    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", fixture.id);
    await page.locator("#options button").nth(fixture.answer).click();
    await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.translations[locale]);

    const saved = await page.evaluate(() => {
      const rows = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
      const session = rows.find(item => item.mode === "timed");
      return session && { sessionId: session.sessionId, answers: session.answers, index: session.index, deadline: session.timeDeadline };
    });
    expect(saved).toBeTruthy();
    expect(saved.answers[String(saved.index)]).toBe(fixture.answer);
    expect(saved.deadline).toBeGreaterThan(Date.now());
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
    await page.locator("#dashboard-sessions-btn").click();
    const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
    await expect(card).toBeVisible();
    await card.locator("summary").click();
    await card.locator('[data-action="resume"]').click();
    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", fixture.id);
    await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.translations[locale]);
    await expect(page.locator("#question-count")).toContainText(/\d+:\d{2}/);
    const restoredDeadline = await page.evaluate(() => state.timeDeadline);
    expect(restoredDeadline).toBe(saved.deadline);
    await page.evaluate(sessionId => {
      const rows = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
      localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify(rows.filter(item => item.sessionId !== sessionId)));
    }, saved.sessionId);
    if (locale !== locales[locales.length - 1]) {
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
    }
  }
});
