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

test("Random All feedback remains bound to its real grammar, vocabulary and kanji source in all 11 locales", async ({ page }) => {
  await prepare(page);
  const fixtures = await page.evaluate(() => {
    const grammar = (window.GRAMMAR_QUIZ_DATA?.questions || []).find(q =>
      !String(q.id || "").startsWith("n2-extra-") &&
      Number.isInteger(q.translationIndex) &&
      Array.isArray(q.choices) && q.choices.length > 1 && Number.isInteger(q.answer)
    );
    const vocabulary = (window.VOCABULARY_QUIZ_DATA?.questions || []).find(q =>
      Array.isArray(q.choices) && q.choices.length > 1 && Number.isInteger(q.answer) && q.term
    );
    const kanjiRow = (window.KANJI_STUDY_DATA || []).find(row => row.word && row.reading && row.example);
    if (!grammar || !vocabulary || !kanjiRow) throw new Error("Real Random All source fixtures are incomplete");
    const kanjiChoices = [kanjiRow.reading, "あ", "い", "う"];
    return [
      { ...grammar, id: "audit-random-all-real-n2", _sourceSubject: "grammar", _randomSubject: "文法N2" },
      { ...vocabulary, id: "audit-random-all-real-vocab", _sourceSubject: "vocabulary", _randomSubject: "語彙" },
      {
        id: "audit-random-all-real-kanji", _sourceSubject: "kanji", _randomSubject: "漢字",
        kind: "kanji-reading", prompt: "「" + kanjiRow.word + "」の読み方は？",
        choices: kanjiChoices, answer: 0, term: kanjiRow.word, reading: kanjiRow.reading,
        example: kanjiRow.example
      }
    ];
  });

  for (const locale of locales) {
    const expected = await page.evaluate(({ locale, fixtures }) => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) {
        throw new Error("Could not switch application locale to " + locale);
      }
      const bank = { questions: fixtures, _randomAll: true };
      window.ACTIVE_QUIZ_DATA = bank;
      window.startSession("random-all", [0, 1, 2], 3);
      return fixtures.map(question => ({
        id: question.id,
        expected: question._sourceSubject === "vocabulary"
          ? window.localizedVocabularyDefinition(question)
          : window.localizedTranslation(question)
      }));
    }, { locale, fixtures });

    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    for (let index = 0; index < fixtures.length; index++) {
      const fixture = fixtures[index];
      expect(expected[index].id).toBe(fixture.id);
      const expectedText = expected[index].expected || "La traduction n’est pas disponible dans cette langue.";
      await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", fixture.id);
      await page.locator("#options button").nth(1).click();
      await expect(page.locator("#feedback")).toBeVisible();
      await expect(page.locator("#feedback .feedback-translation")).toHaveText(expectedText);
      if (index < fixtures.length - 1) await page.locator("#next-btn").click();
    }

    if (locale !== locales[locales.length - 1]) {
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
    }
  }
});
