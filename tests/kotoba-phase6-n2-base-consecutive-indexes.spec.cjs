const { test, expect } = require("@playwright/test");
const locales = ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    if (!localStorage.getItem("n2-player-profile-v1")) localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "KOToba Phase 6 QA", avatarId: 100, avatarCatalogVersion: "2026-12-new-gen-v1", xp: 0, xpByDay: {}, completed: [], earned: [], title: "Débutant", setupComplete: true
    }));
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20000 });
}

test("two consecutive N2 base questions keep their own translation indexes in every locale", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(locales => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const translations = window.N2_QUESTION_TRANSLATIONS || {};
    const usable = bank.map((question, index) => ({question,index})).filter(({question}) =>
      !String(question.id || "").startsWith("n2-extra-") &&
      Number.isInteger(question.translationIndex) &&
      Array.isArray(question.choices) && question.choices.length > 1 &&
      Number.isInteger(question.answer) &&
      locales.every(locale => typeof translations[locale]?.[question.translationIndex] === "string" && translations[locale][question.translationIndex].trim())
    );
    const pair = usable.find((item, i) => usable.slice(i + 1).some(other => other.question.translationIndex !== item.question.translationIndex));
    if (!pair) throw new Error("Two N2 base questions with distinct translation indexes and complete 11-locale translations are required");
    const second = usable.find(item => item.question.translationIndex !== pair.question.translationIndex);
    return [pair, second].map(({question,index}) => ({
      index, id: question.id, prompt: question.prompt, translationIndex: question.translationIndex,
      translations: Object.fromEntries(locales.map(locale => [locale, translations[locale][question.translationIndex]])),
      wrong: (question.answer + 1) % question.choices.length
    }));
  }, locales);
  expect(fixture[0].translationIndex).not.toBe(fixture[1].translationIndex);
  for (const locale of locales) {
    await page.evaluate(locale => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) throw new Error("Locale switch failed: " + locale);
      window.ACTIVE_QUIZ_DATA = window.GRAMMAR_QUIZ_DATA;
      /* session starts below with the deterministic fixture order */
    }, locale);
    // Replace the deterministic order using the selected real fixture indexes.
    await page.evaluate(({locale, order}) => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) throw new Error("Locale switch failed: " + locale);
      window.ACTIVE_QUIZ_DATA = window.GRAMMAR_QUIZ_DATA;
      window.startSession("classic", order, 2);
    }, {locale, order: fixture.map(q => q.index)});
    for (let i=0;i<2;i++) {
      const q=fixture[i];
      await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
      await expect(page.locator("#question-prompt")).toHaveAttribute("data-translation-index", String(q.translationIndex));
      await expect(page.locator("#question-prompt")).toContainText(q.prompt);
      await page.locator("#options button").nth(q.wrong).click();
      await expect(page.locator("#feedback")).toBeVisible();
      await expect(page.locator("#feedback .feedback-translation")).toHaveText(q.translations[locale]);
      if(i===0) await page.locator("#next-btn").click();
    }
    if(locale!==locales[locales.length-1]) {
      await page.locator("#quiz-exit").click().catch(()=>{});
      await page.reload({waitUntil:"domcontentloaded"});
      await expect(page.locator("#screen-dashboard")).toHaveClass(/active/,{timeout:20000});
    }
  }
});
