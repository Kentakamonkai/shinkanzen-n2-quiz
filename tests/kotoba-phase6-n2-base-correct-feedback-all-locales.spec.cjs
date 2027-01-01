const { test, expect } = require("@playwright/test");

const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    if (!localStorage.getItem("n2-player-profile-v1")) {
      localStorage.setItem("n2-player-profile-v1", JSON.stringify({
        name: "KOToba Phase 6 QA",
        avatarId: 100, avatarCatalogVersion: "2026-12-new-gen-v1",
        xp: 0,
        xpByDay: {},
        completed: [],
        earned: [],
        title: "Débutant",
        setupComplete: true
      }));
    }
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
}

test("N2 base correct-answer feedback uses the active question's translation index in all 11 locales", async ({ page }) => {
  await prepare(page);

  const fixture = await page.evaluate(locales => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const translations = window.N2_QUESTION_TRANSLATIONS || {};
    const questionIndex = bank.findIndex(question =>
      Number.isInteger(question.translationIndex) &&
      question.grammar === "saichu" &&
      locales.every(locale =>
        typeof translations[locale]?.[question.translationIndex] === "string" &&
        translations[locale][question.translationIndex].trim() &&
        typeof window.N2_QUESTION_EXPLANATIONS?.[locale]?.[question.grammar] === "string" &&
        window.N2_QUESTION_EXPLANATIONS[locale][question.grammar].trim()
      ) &&
      Array.isArray(question.choices) &&
      question.choices.length > 1 &&
      Number.isInteger(question.answer)
    );
    if (questionIndex < 0) {
      throw new Error("No usable N2 base question has a non-empty indexed translation in all 11 locales");
    }
    const question = bank[questionIndex];
    return {
      questionIndex,
      id: String(question.id || ""),
      prompt: question.prompt,
      translationIndex: question.translationIndex,
      translations: Object.fromEntries(locales.map(locale => [
        locale,
        translations[locale][question.translationIndex]
      ])),
      explanations: Object.fromEntries(locales.map(locale => [
        locale,
        window.N2_QUESTION_EXPLANATIONS[locale][question.grammar]
      ])),
      grammar: question.grammar,
      correct: question.answer,
      question
    };
  }, locales);

  expect(fixture.id).not.toMatch(/^n2-extra-/);
  expect(fixture.translationIndex).toBeGreaterThanOrEqual(0);

  for (const locale of locales) {
    const started = await page.evaluate(({ locale, fixture }) => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) {
        throw new Error("Could not switch application locale to " + locale);
      }
      window.ACTIVE_QUIZ_DATA = window.GRAMMAR_QUIZ_DATA;
      const expected = window.localizedTranslation(fixture.question);
      window.startSession("classic", [fixture.questionIndex], 1);
      return { expected, activeLocale: window.getAppLanguage() };
    }, { locale, fixture });

    expect(started.activeLocale, locale + " should be active before answering").toBe(locale);
    expect(started.expected, locale + " resolver should use the active question's indexed translation")
      .toBe(fixture.translations[locale]);

    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    await expect(page.locator("#question-prompt")).toHaveAttribute(
      "data-translation-index",
      String(fixture.translationIndex)
    );
    await expect(page.locator("#question-prompt")).toContainText(fixture.prompt);
    await page.locator("#options button").nth(fixture.correct).click();
    await expect(page.locator("#feedback")).toBeVisible();
    await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.translations[locale]);
    await expect(page.locator("#feedback .feedback-explanation p").nth(1))
      .toHaveText(fixture.explanations[locale]);
    await expect(page.locator("#feedback .feedback-translation"))
      .not.toContainText("Traduction indisponible");
    await expect(page.locator("#feedback .feedback-translation"))
      .not.toContainText("Translation unavailable");
  }
});
