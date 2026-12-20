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

test("Theme-betsu grammar feedback uses an explicit localized fallback in every locale without leaking its French gloss", async ({ page }) => {
  await prepare(page);
  const question = {
    id: "audit-theme-grammar-fallback-all-locales",
    _sourceSubject: "theme-betsu-grammar",
    prompt: "テーマ別文法の確認問題",
    meaning: "Glose française qui ne doit jamais fuiter",
    choices: ["正解", "不正解"],
    answer: 0,
    grammar: "audit"
  };

  for (const locale of locales) {
    const expected = await page.evaluate(({ locale, question }) => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) {
        throw new Error("Could not switch application locale to " + locale);
      }
      window.ACTIVE_QUIZ_DATA = { questions: [question] };
      return window.localizedTranslation(question);
    }, { locale, question });
    expect(expected).toBeTruthy();
    expect(expected).not.toContain(question.meaning);

    await page.evaluate(({ question }) => {
      window.ACTIVE_QUIZ_DATA = { questions: [question] };
      window.startSession("classic", [0], 1);
    }, { question });
    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    await page.locator("#options button").nth(1).click();
    await expect(page.locator("#feedback")).toBeVisible();
    const rendered = page.locator("#feedback .feedback-translation");
    await expect(rendered).toHaveText(expected);
    await expect(rendered).not.toContainText(question.meaning);

    if (locale !== locales[locales.length - 1]) {
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
    }
  }
});
