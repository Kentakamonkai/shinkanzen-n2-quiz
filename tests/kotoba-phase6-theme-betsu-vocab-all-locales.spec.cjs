const { test, expect } = require("@playwright/test");

const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];

async function prepare(page) {
  await page.addInitScript(() => {
    if (!localStorage.getItem("shinkanzenN2Language")) localStorage.setItem("shinkanzenN2Language", "fr");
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

test("Theme-betsu vocabulary feedback resolves the active word definition or a localized fallback in all 11 locales", async ({ page }) => {
  await prepare(page);

  for (const locale of locales) {
    await page.evaluate(locale => localStorage.setItem("shinkanzenN2Language", locale), locale);
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });

    const fixture = await page.evaluate(() => {
      const words = new Set(["始める", "心配する", "それでも", "親"]);
      const rows = window.THEME_BETSU_DATA?.vocabulary?.filter(row => words.has(row[1]) && row[0] === 1) || [];
      if (rows.length !== 4) throw new Error("The four deterministic Theme-betsu vocabulary fixtures are required");
      window.THEME_BETSU_DATA.vocabulary = rows;
      window.studyQuestionSelection = {
        selectQuestions(pool) {
          const question = pool.find(item => item.term === "始める");
          if (!question) throw new Error("The active Theme-betsu vocabulary question was not found");
          window.__kotobaThemeVocabActiveQuestion = question;
          return [question];
        }
      };
      return { count: rows.length };
    });
    expect(fixture.count).toBe(4);

    await page.locator("#dashboard-theme-betsu").click();
    await page.locator('[data-theme-cat="vocab"]').click();
    await page.locator('[data-theme-ch="all"]').click();
    await page.locator("#theme-selection-start").click();
    await expect(page.locator("#theme-practice-panel")).toBeVisible();

    const expected = await page.evaluate(() => {
      const question = window.__kotobaThemeVocabActiveQuestion;
      if (!question) throw new Error("No active Theme-betsu vocabulary question was selected");
      return {
        locale: window.getAppLanguage(),
        term: question.term,
        meaning: question.meaning,
        resolved: window.localizedVocabularyDefinition({
          _sourceSubject: "theme-betsu-vocab",
          term: question.term,
          meaning: question.meaning
        }),
        wrongIndex: question.choices.findIndex(choice => choice !== question.answer)
      };
    });
    expect(expected.locale).toBe(locale);
    expect(expected.term).toBe("始める");
    expect(expected.meaning).toBe("commencer");
    expect(expected.resolved).toBeTruthy();
    expect(expected.wrongIndex).toBeGreaterThanOrEqual(0);
    if (locale !== "fr") {
      expect(expected.resolved, locale + " must not leak the French-only source gloss").not.toBe(expected.meaning);
    }

    await page.locator('#theme-answer-area [data-theme-option="' + expected.wrongIndex + '"]').click();
    await expect(page.locator("#theme-feedback")).toBeVisible();
    await expect(page.locator("#theme-feedback .theme-vocabulary-definition")).toHaveText(expected.resolved);
    await expect(page.locator("#theme-feedback .theme-sentence-translation")).toHaveCount(0);

    if (locale !== locales[locales.length - 1]) {
      await page.locator("#theme-next").click();
      await expect(page.locator("#theme-return-chapters")).toBeVisible();
      await page.locator("#theme-return-chapters").click();
      await expect(page.locator("#theme-chapter-panel")).toBeVisible();
    }
  }
});
