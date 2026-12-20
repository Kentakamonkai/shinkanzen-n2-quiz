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

test("N2 extra correct-answer feedback uses the active question translation in all 11 locales", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(locales => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const question = bank.find(item =>
      String(item.id || "").startsWith("n2-extra-") &&
      Array.isArray(item.choices) && item.choices.length > 1 &&
      Number.isInteger(item.answer) &&
      locales.every(locale => typeof item.translations?.[locale] === "string" && item.translations[locale].trim())
    );
    if (!question) throw new Error("No real N2 extra question has complete translations in all 11 supported locales");
    return {
      id: String(question.id), prompt: question.prompt, answer: question.answer,
      translations: Object.fromEntries(locales.map(locale => [locale, question.translations[locale]])),
      question
    };
  }, locales);
  expect(fixture.id).toMatch(/^n2-extra-/);

  for (const locale of locales) {
    const started = await page.evaluate(({ locale, question }) => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) {
        throw new Error("Could not switch application locale to " + locale);
      }
      window.ACTIVE_QUIZ_DATA = { questions: [question] };
      const expected = window.localizedTranslation(question);
      window.startSession("classic", [0], 1);
      return { expected, activeLocale: window.getAppLanguage() };
    }, { locale, question: fixture.question });

    expect(started.activeLocale).toBe(locale);
    expect(started.expected).toBe(fixture.translations[locale]);
    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", fixture.id);
    await expect(page.locator("#question-prompt")).toContainText(fixture.prompt);
    await page.locator("#options button").nth(fixture.answer).click();
    await expect(page.locator("#feedback")).toBeVisible();
    await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.translations[locale]);
    await expect(page.locator("#feedback .feedback-translation")).not.toContainText("Traduction indisponible");
    await expect(page.locator("#feedback .feedback-translation")).not.toContainText("Translation unavailable");
    if (locale !== locales[locales.length - 1]) {
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
    }
  }
});
