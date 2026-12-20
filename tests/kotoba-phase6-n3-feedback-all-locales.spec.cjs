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
  await page.locator("#dashboard-n3-open").click();
  await expect(page.locator("#screen-n3-world")).toHaveClass(/active/);
}

test("N3 generated-question feedback shows the active sentence and grammar rule in all 11 locales", async ({ page }) => {
  await prepare(page);

  const target = await page.evaluate(locales => {
    const bank = window.N3_QUIZ_DATA?.questions || [];
    const question = bank.find(item =>
      item.source === "new" &&
      item.block === "1" &&
      Array.isArray(item.choices) &&
      item.choices.length > 1 &&
      Number.isInteger(item.answer) &&
      locales.every(locale =>
        typeof item.promptTranslations?.[locale] === "string" && item.promptTranslations[locale].trim() &&
        typeof item.ruleTranslations?.[locale] === "string" && item.ruleTranslations[locale].trim() &&
        typeof item.contextTranslations?.[locale] === "string" && item.contextTranslations[locale].trim()
      )
    );
    if (!question) throw new Error("No generated N3 question has complete prompt, rule and context translations in all 11 locales");
    return { id: question.id, block: question.block };
  }, locales);

  expect(target.id).toMatch(/^n3-1-new-/);

  await page.evaluate(({ target, locales }) => {
    const question = window.N3_QUIZ_DATA.questions.find(item => item.id === target.id);
    if (!question) throw new Error("Target N3 question disappeared: " + target.id);
    window.__kotobaN3ActiveQuestion = null;
    window.studyQuestionSelection = {
      selectQuestions(pool) {
        const active = pool.find(item => item.id === target.id);
        if (!active) throw new Error("The real N3 target question was not included in the selected block");
        window.__kotobaN3ActiveQuestion = active;
        return [active];
      }
    };
    window.N3Study.toggleBlock(target.block);
  }, { target, locales });

  for (const locale of locales) {
    const expected = await page.evaluate(({ locale, targetId }) => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) {
        throw new Error("Could not switch application locale to " + locale);
      }
      window.N3Study.translate();
      const active = window.N3_QUIZ_DATA.questions.find(item => item.id === targetId);
      return {
        activeLocale: window.getAppLanguage(),
        prompt: active.promptTranslations[locale],
        rule: active.ruleTranslations[locale],
        context: active.contextTranslations[locale]
      };
    }, { locale, targetId: target.id });

    expect(expected.activeLocale, locale + " should be active before the N3 session").toBe(locale);
    await page.evaluate(() => window.N3Study.startSession());
    await expect(page.locator("#screen-n3-quiz")).toHaveClass(/active/);
    await expect(page.locator("#n3-question-feedback")).toBeHidden();
    await expect(page.locator("#n3-question-prompt")).toContainText(
      await page.evaluate(() => window.__kotobaN3ActiveQuestion.prompt)
    );

    const wrongIndex = await page.evaluate(() => (window.__kotobaN3ActiveQuestion.answer + 1) % window.__kotobaN3ActiveQuestion.choices.length);
    await page.locator("#n3-question-choices button").nth(wrongIndex).click();
    const feedback = page.locator("#n3-question-feedback");
    await expect(feedback).toBeVisible();
    const sections = feedback.locator(".n3-feedback-section");
    await expect(sections).toHaveCount(3);
    await expect(sections.nth(0).locator("p")).toHaveText(expected.prompt);
    await expect(sections.nth(1).locator("p")).toHaveText(expected.rule);
    await expect(sections.nth(2).locator("p")).not.toBeEmpty();
    await expect(feedback).not.toContainText("Traduction de cette phrase non encore disponible");
    await expect(feedback).not.toContainText("A translation for this sentence is not available yet.");

    if (locale !== locales[locales.length - 1]) {
      await page.locator("#n3-quiz-back").click();
      await expect(page.locator("#screen-n3-world")).toHaveClass(/active/);
    }
  }
});
