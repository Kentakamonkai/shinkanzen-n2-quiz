const { test, expect } = require("@playwright/test");
const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    if (!localStorage.getItem("n2-player-profile-v1")) {
      localStorage.setItem("n2-player-profile-v1", JSON.stringify({
        name: "KOToba Phase 6 QA", avatarId: 100, avatarCatalogVersion: "2026-12-new-gen-v1", xp: 0, xpByDay: {},
        completed: [], earned: [], title: "Débutant", setupComplete: true
      }));
    }
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
}

test("N2 extra feedback remains bound to three distinct real questions in every locale", async ({ page }) => {
  await prepare(page);
  const fixtures = await page.evaluate(locales => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const usable = bank.map((question, index) => ({ question, index })).filter(({ question }) =>
      String(question.id || "").startsWith("n2-extra-") &&
      Array.isArray(question.choices) && question.choices.length > 1 &&
      Number.isInteger(question.answer) &&
      locales.every(locale => typeof question.translations?.[locale] === "string" && question.translations[locale].trim())
    );
    if (usable.length < 3) throw new Error("At least three translated N2 extra questions are required");
    const selected = [usable[0], usable[Math.floor(usable.length / 2)], usable[usable.length - 1]];
    if (new Set(selected.map(item => item.question.id)).size !== 3) throw new Error("Three distinct N2 extra question IDs are required");
    return selected.map(({ question, index }) => ({
      index, id: question.id, prompt: question.prompt,
      answer: question.answer, choices: question.choices,
      translations: Object.fromEntries(locales.map(locale => [locale, question.translations[locale]]))
    }));
  }, locales);

  for (const locale of locales) {
    await page.evaluate(({ locale, fixtures }) => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) {
        throw new Error("Could not switch application locale to " + locale);
      }
      window.ACTIVE_QUIZ_DATA = window.GRAMMAR_QUIZ_DATA;
      window.startSession("classic", fixtures.map(item => item.index), fixtures.length);
    }, { locale, fixtures });

    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    for (let i = 0; i < fixtures.length; i++) {
      const fixture = fixtures[i];
      await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", String(fixture.id));
      await expect(page.locator("#question-prompt")).toContainText(fixture.prompt);
      await page.locator("#options button").nth((fixture.answer + 1) % fixture.choices.length).click();
      await expect(page.locator("#feedback")).toBeVisible();
      await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.translations[locale]);
      if (i < fixtures.length - 1) await page.locator("#next-btn").click();
    }

    if (locale !== locales[locales.length - 1]) {
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
    }
  }
});
