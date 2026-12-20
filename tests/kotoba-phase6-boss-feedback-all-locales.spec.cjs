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

test("Boss feedback resolves the active grammar, vocabulary and kanji source in all 11 locales", async ({ page }) => {
  await prepare(page);
  const fixtures = await page.evaluate(() => {
    const grammar = (window.GRAMMAR_QUIZ_DATA?.questions || []).find(q =>
      Array.isArray(q.choices) && q.choices.length > 1 && Number.isInteger(q.answer) &&
      Number.isInteger(q.translationIndex)
    );
    const vocabulary = (window.VOCABULARY_QUIZ_DATA?.questions || []).find(q =>
      Array.isArray(q.choices) && q.choices.length > 1 && Number.isInteger(q.answer) && q.term
    );
    const row = (window.KANJI_STUDY_DATA || []).find(item => item.word && item.reading && item.example);
    if (!grammar || !vocabulary || !row) throw new Error("Real Boss source fixtures are incomplete");
    return [
      { ...grammar, id: "audit-boss-grammar-locale", _sourceSubject: "grammar" },
      { ...vocabulary, id: "audit-boss-vocabulary-locale", _sourceSubject: "vocabulary" },
      {
        id: "audit-boss-kanji-locale", _sourceSubject: "kanji", kind: "kanji-reading",
        prompt: "「" + row.word + "」の読み方は？",
        choices: [row.reading, "あ", "い", "う"], answer: 0,
        term: row.word, reading: row.reading, example: row.example
      }
    ];
  });

  for (const locale of locales) {
    const expected = await page.evaluate(({ locale, fixtures }) => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) {
        throw new Error("Could not switch application locale to " + locale);
      }
      window.ACTIVE_QUIZ_DATA = { questions: fixtures };
      window.startSession("boss", [0, 1, 2], 3);
      return fixtures.map(question => ({
        id: question.id,
        expected: question._sourceSubject === "vocabulary"
          ? window.localizedVocabularyDefinition(question)
          : window.localizedTranslation(question)
      }));
    }, { locale, fixtures });

    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    await expect(page.locator("#boss-hud")).toBeVisible();
    for (let index = 0; index < fixtures.length; index++) {
      const fixture = fixtures[index];
      expect(expected[index].id).toBe(fixture.id);
      const expectedText = expected[index].expected || "La traduction n’est pas disponible dans cette langue.";
      await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", fixture.id);
      await page.locator("#options button").nth(1).click();
      await expect(page.locator("#feedback")).toBeVisible();
      await expect(page.locator("#feedback .feedback-translation")).toHaveText(expectedText);
      if (fixture._sourceSubject === "kanji") {
        await expect(page.locator("#feedback .feedback-translation")).not.toContainText(fixture.example);
      }
      if (index < fixtures.length - 1) await page.locator("#next-btn").click();
    }

    if (locale !== locales[locales.length - 1]) {
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
    }
  }
});
