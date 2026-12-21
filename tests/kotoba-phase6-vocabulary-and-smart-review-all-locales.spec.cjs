const { test, expect } = require("@playwright/test");

const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];
const fallbackByLocale = {
  fr: "Définition non disponible pour cette entrée.",
  en: "No definition is available for this entry.",
  vi: "Chưa có định nghĩa cho mục từ này.",
  "zh-CN": "暂未提供该词条的释义。",
  "zh-TW": "尚未提供此詞條的釋義。",
  ko: "이 항목의 뜻은 아직 제공되지 않습니다.",
  es: "No hay una definición disponible para esta entrada.",
  it: "La definizione di questa voce non è disponibile.",
  ne: "यस प्रविष्टिको अर्थ उपलब्ध छैन।",
  my: "ဤစကားလုံးအတွက် အဓိပ္ပာယ် မရရှိသေးပါ။",
  be: "Тлумачэнне гэтага слова пакуль недаступнае."
};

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

test("real vocabulary feedback and missing-definition fallback stay localized in all 11 locales", async ({ page }) => {
  test.setTimeout(8 * 60 * 1000);
  await prepare(page);
  const fixture = await page.evaluate(locales => {
    const bank = window.VOCABULARY_QUIZ_DATA?.questions || [];
    const vocabulary = typeof PANDA_VOCAB !== "undefined" ? PANDA_VOCAB : {};
    const aliases = term => String(term || "").split(/[／/｜]/).map(value => value.trim()).filter(Boolean);
    const localizedEntries = bank.filter(question => {
      const entry = aliases(question.term).map(alias => vocabulary[alias]).find(Boolean);
      return entry?.meaning && locales.every(locale =>
        typeof entry.meaning[locale] === "string" && entry.meaning[locale].trim()
      ) && Array.isArray(question.choices) && question.choices.length > 1 &&
        Number.isInteger(question.answer);
    });
    if (localizedEntries.length < 2) throw new Error("Two distinct real vocabulary questions with definitions in all 11 locales are required");
    const fallbackSource = bank.find(question =>
      Array.isArray(question.choices) && question.choices.length > 1 &&
      Number.isInteger(question.answer) && question.hint
    );
    if (!fallbackSource) throw new Error("A real vocabulary question is required for the missing-definition fallback fixture");
    const fallback = {
      ...fallbackSource,
      term: "__kotoba_phase6_missing_definition__",
      hint: "文脈に合う様子・状態",
      _sourceSubject: "vocabulary"
    };
    return { localized: localizedEntries.slice(0, 2), fallback };
  }, locales);

  for (const locale of locales) {
    await page.evaluate(({ locale, questions }) => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) {
        throw new Error("Could not switch application locale to " + locale);
      }
      window.VOCABULARY_QUIZ_DATA.questions = questions;
      window.ACTIVE_QUIZ_DATA = window.VOCABULARY_QUIZ_DATA;
      window.ACTIVE_VOCABULARY_CATEGORY = "all";
      window.startSession("classic", [0, 1], 2);
    }, { locale, questions: fixture.localized });

    for (let index = 0; index < fixture.localized.length; index++) {
      const question = await page.evaluate(() => window.ACTIVE_QUIZ_DATA.questions[state.order[state.index]]);
      expect(fixture.localized.some(item => String(item.id) === String(question.id))).toBe(true);
      const expectedDefinition = await page.evaluate(question => window.localizedVocabularyDefinition(question), question);
      expect(expectedDefinition).toBeTruthy();
      await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
      await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", String(question.id));
      const answerIndex = index === 0 ? question.answer : (question.answer + 1) % question.choices.length;
      await page.locator("#options button").nth(answerIndex).click();
      await expect(page.locator("#feedback .feedback-translation")).toHaveText(expectedDefinition);
      if (index === 0) await page.locator("#next-btn").click();
    }

    await page.evaluate(({ locale, question }) => {
      window.setAppLanguage(locale);
      window.VOCABULARY_QUIZ_DATA.questions = [question];
      window.ACTIVE_QUIZ_DATA = window.VOCABULARY_QUIZ_DATA;
      window.ACTIVE_VOCABULARY_CATEGORY = "all";
      window.startSession("classic", [0], 1);
    }, { locale, question: fixture.fallback });
    await page.locator("#options button").nth(fixture.fallback.answer).click();
    await expect(page.locator("#feedback .feedback-translation")).toHaveText(fallbackByLocale[locale]);
    if (locale !== "fr") {
      await expect(page.locator("#feedback .feedback-translation")).not.toContainText(fallbackByLocale.fr);
    }
  }
});

test("Smart Review feedback remains attached to the restored question in all 11 locales", async ({ page }) => {
  test.setTimeout(8 * 60 * 1000);
  await prepare(page);
  const indices = await page.evaluate(locales => {
    const questions = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const usable = questions.map((question, index) => ({ question, index })).filter(({ question }) =>
      Array.isArray(question.choices) && question.choices.length > 1 &&
      Number.isInteger(question.answer) &&
      locales.every(locale => typeof question.translations?.[locale] === "string" && question.translations[locale].trim())
    );
    const uniqueQuestionIndices = window.studyQuestionSelection?.uniqueIndices
      ? window.studyQuestionSelection.uniqueIndices(usable.map(item => item.index), questions)
      : usable.map(item => item.index);
    if (uniqueQuestionIndices.length < 2) throw new Error("Two distinct real grammar questions with translations in all 11 locales are required");
    return uniqueQuestionIndices.slice(0, 2);
  }, locales);
  expect(indices).toHaveLength(2);

  for (const locale of locales) {
    const saved = await page.evaluate(({ locale, indices }) => {
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) {
        throw new Error("Could not switch application locale to " + locale);
      }
      window.ACTIVE_QUIZ_DATA = window.GRAMMAR_QUIZ_DATA;
      window.startSession("smart", indices, 2);
      const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
      const sessionId = state.sessionId;
      const session = sessions.find(item => item.sessionId === sessionId && item.subjectId === "smart-review" && item.mode === "smart");
      if (!session) throw new Error("The current Smart Review session was not saved");
      const bank = session.smartQuestionBank || [];
      const first = bank[session.order[session.index]];
      const second = bank[session.order[session.index + 1]];
      if (!first || !second) throw new Error("Smart Review snapshot does not contain two questions");
      return {
        sessionId: session.sessionId,
        firstId: String(first.id),
        firstAnswer: first.answer,
        firstChoiceCount: first.choices.length,
        secondId: String(second.id),
        secondPrompt: second.prompt
      };
    }, { locale, indices });
    expect(saved.sessionId).toBeTruthy();

    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", saved.firstId);
    await page.locator("#options button").nth((saved.firstAnswer + 1) % saved.firstChoiceCount).click();
    await expect(page.locator("#feedback")).toBeVisible();
    await page.locator("#next-btn").click();
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });

    const persisted = await page.evaluate(sessionId => {
      const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
      return sessions.find(item => item.sessionId === sessionId) || null;
    }, saved.sessionId);
    expect(persisted, "Smart Review session must survive a full page reload").toBeTruthy();
    expect(persisted.subjectId).toBe("smart-review");
    expect(persisted.smartQuestionBank.length).toBeGreaterThan(1);

    await page.evaluate(locale => window.setAppLanguage(locale), locale);
    await page.locator("#dashboard-sessions-btn").click();
    await expect(page.locator("#screen-sessions")).toHaveClass(/active/, { timeout: 15_000 });
    const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
    await expect(card).toBeVisible({ timeout: 15_000 });
    await card.locator("summary").click();
    await card.locator('[data-action="resume"]').click();
    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", saved.secondId);
    await expect(page.locator("#question-prompt")).toContainText(saved.secondPrompt);

    const restored = await page.evaluate(() => {
      const bank = window.ACTIVE_QUIZ_DATA?.questions || [];
      const question = bank[state.order[state.index]];
      return {
        id: String(question.id),
        answer: question.answer,
        choiceCount: question.choices.length,
        expected: window.localizedTranslation(question)
      };
    });
    expect(restored.id).toBe(saved.secondId);
    expect(restored.expected).toBeTruthy();
    await page.locator("#options button").nth((restored.answer + 1) % restored.choiceCount).click();
    await expect(page.locator("#feedback")).toBeVisible();
    await expect(page.locator("#feedback .feedback-translation")).toHaveText(restored.expected);
    if (locale !== locales[locales.length - 1]) {
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
    }
  }
});
