"use strict";

const { test, expect } = require("@playwright/test");

const locales = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "Locale Audit",
      avatarId: 100, avatarCatalogVersion: "2026-12-new-gen-v1",
      xp: 0,
      xpByDay: {},
      completed: [],
      earned: [],
      title: "Débutant",
      setupComplete: true
    }));
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
}

async function expectNoHorizontalOverflow(page, label) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth
  }));
  expect(dimensions.document, label + " document overflow").toBeLessThanOrEqual(dimensions.viewport + 2);
  expect(dimensions.body, label + " body overflow").toBeLessThanOrEqual(dimensions.viewport + 2);
}

test("settings and player-card UI switch cleanly across all 11 supported locales", async ({ page }) => {
  await prepare(page);
  await page.locator("#settings-open").click();
  await expect(page.locator("#screen-settings")).toHaveClass(/active/);

  const settingsTitles = new Set();
  const playerCardLabels = new Set();

  for (const locale of locales) {
    await page.locator("#settings-language-select").selectOption(locale);
    await expect.poll(() => page.evaluate(() => window.getAppLanguage?.() || "")).toBe(locale);
    await expect(page.locator("html")).toHaveAttribute("lang", new RegExp("^" + locale.split("-")[0]));
    const title = (await page.locator('[data-onboarding="settingsTitle"]').innerText()).trim();
    const languageLabel = (await page.locator('[data-onboarding="languageSetting"]').innerText()).trim();
    expect(title, locale + " settings title").not.toBe("");
    expect(languageLabel, locale + " language label").not.toBe("");
    settingsTitles.add(title);

    await page.setViewportSize({ width: 390, height: 844 });
    await expectNoHorizontalOverflow(page, locale + " settings mobile");
    await page.locator("#global-home-btn").click();
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
    const playerLabel = (await page.locator('[data-onboarding="playerCardLabel"]').innerText()).trim();
    expect(playerLabel, locale + " player-card label").not.toBe("");
    playerCardLabels.add(playerLabel);
    await expectNoHorizontalOverflow(page, locale + " dashboard mobile");

    await page.locator("#settings-open").click();
    await expect(page.locator("#screen-settings")).toHaveClass(/active/);
  }

  expect(settingsTitles.size, "settings title should be translated distinctly in every locale").toBe(locales.length);
  expect(playerCardLabels.size, "player-card label should be translated distinctly in every locale").toBe(locales.length);
});


test("personal question lists and their dashboard shortcut update immediately in every locale", async ({ page }) => {
  await prepare(page);
  await page.locator("#dashboard-question-lists-btn").click();
  await expect(page.locator("#screen-question-lists")).toHaveClass(/active/);

  const expected = {
    vi: ["Danh sách câu hỏi của tôi", "Danh sách câu hỏi", "Tạo danh sách", "Cần ôn tập"],
    "zh-CN": ["我的题目清单", "我的题目清单", "创建清单", "待复习"],
    "zh-TW": ["我的題目清單", "我的題目清單", "建立清單", "待複習"],
    ko: ["내 질문 목록", "내 질문 목록", "목록 만들기", "복습할 문제"],
    es: ["Mis listas de preguntas", "Mis listas de preguntas", "Crear una lista", "Para repasar"],
    it: ["Le mie liste di domande", "Le mie liste di domande", "Crea una lista", "Da ripassare"],
    ne: ["मेरा प्रश्न सूची", "मेरा प्रश्न सूची", "सूची बनाउनुहोस्", "पुनरावलोकन गर्नुपर्ने"],
    my: ["ကျွန်ုပ်၏ မေးခွန်းစာရင်းများ", "မေးခွန်းစာရင်းများ", "စာရင်းဖန်တီးရန်", "ပြန်လည်လေ့လာရန်"],
    fr: ["Mes listes de questions", "Mes listes de questions", "Créer une liste", "À revoir"],
    en: ["My question lists", "My question lists", "Create a list", "To review"],
    be: ["Мае спісы пытанняў", "Мае спісы пытанняў", "Стварыць спіс", "Паўтарыць"]
  };

  for (const locale of locales) {
    await page.evaluate((code) => window.setAppLanguage(code), locale);
    const [title, shortcut, create, defaultList] = expected[locale];
    await expect(page.locator("#question-lists-title")).toHaveText(title);
    await expect(page.locator("#dashboard-question-lists-btn .player-shortcut-label")).toHaveText(shortcut);
    await expect(page.locator("#question-list-create-submit")).toContainText(create);
    await expect(page.locator("#question-list-active-header h2")).toHaveText(defaultList);
    await expect(page.locator("#question-lists-eyebrow")).not.toBeEmpty();
    await expect(page.locator("#question-lists-back")).not.toBeEmpty();
  }
});


test("random mix and mini-game labels refresh immediately after every language switch", async ({ page }) => {
  await prepare(page);
  const expected = {
    vi: ["Thử thách trộn ngẫu nhiên", "Bắt đầu thử thách"],
    "zh-CN": ["随机大混合", "开始挑战"],
    "zh-TW": ["隨機大混合", "開始挑戰"],
    ko: ["랜덤 믹스 챌린지", "도전 시작"],
    es: ["La gran mezcla", "Empezar el reto"],
    it: ["Il grande mix", "Inizia la sfida"],
    ne: ["र्‍यान्डम मिक्स चुनौती", "चुनौती सुरु गर्नुहोस्"],
    my: ["ကျပန်း မစ်စ် စိန်ခေါ်မှု", "စိန်ခေါ်မှု စတင်ရန်"],
    fr: ["Le grand mélange", "Lancer le défi"],
    en: ["The big mix", "Start the challenge"],
    be: ["Вялікая выпадковая сумесь", "Пачаць заданне"]
  };

  for (const locale of locales) {
    await page.evaluate(code => window.setAppLanguage(code), locale);
    await expect(page.locator("#random-all-title")).toHaveText(expected[locale][0]);
    await expect(page.locator("#random-all-start-label")).toHaveText(expected[locale][1]);
    await expect(page.locator("#arcade-title")).toHaveText(/.+/);
    await expect(page.locator("html")).toHaveAttribute("lang", new RegExp("^" + locale.split("-")[0]));
  }

  await page.locator('.game-card[data-mode="boss"]').click();
  await expect(page.locator("#mini-game-dialog")).toBeVisible();
  const backLabels = {
    vi: "Quay lại", "zh-CN": "返回", "zh-TW": "返回", ko: "뒤로",
    es: "Volver", it: "Indietro", ne: "फर्कनुहोस्", my: "နောက်သို့",
    fr: "Retour", en: "Back", be: "Назад"
  };
  for (const locale of locales) {
    await page.locator("#mini-game-dialog-cancel").click();
    await page.evaluate(code => window.setAppLanguage(code), locale);
    await page.locator('.game-card[data-mode="boss"]').click();
    await expect(page.locator("#mini-game-dialog-cancel")).toHaveText(backLabels[locale]);
  }
  await page.evaluate(() => window.setAppLanguage("fr"));
  await expect(page.locator("#mini-game-dialog-description")).toContainText("Un mélange de toutes les matières");
  await page.evaluate(() => window.setAppLanguage("en"));
  await expect(page.locator("#mini-game-dialog-description")).toContainText("A mixed challenge combining");
});

test("saved game mode labels are derived from the active locale, not the stored session locale", async () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const source = fs.readFileSync(path.resolve(__dirname, "../app.js"), "utf8");
  expect(source).toContain("function localizedSessionModeLabel(session)");
  expect(source).toContain("localizedSessionModeLabel(session)");
  expect(source).not.toContain('modes[session.mode]||session.modeLabel||"Mini-jeu"');
});



test("the quiz subject or mode appears only in the page eyebrow, not again above each question", async () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const html = fs.readFileSync(path.resolve(__dirname, "../index.html"), "utf8");
  const quizTopStart = html.indexOf('<div class="quiz-top">');
  const quizTopEnd = html.indexOf("</div>", quizTopStart);
  const quizTop = html.slice(quizTopStart, quizTopEnd);
  expect(quizTop, "shared quiz page eyebrow").toContain('class="eyebrow" data-i18n="subjectName"');

  const questionCardStart = html.indexOf('<article class="question-card">');
  const questionCardEnd = html.indexOf("</article>", questionCardStart);
  const questionCard = html.slice(questionCardStart, questionCardEnd);
  expect(questionCard, "shared question card").not.toContain('data-i18n="subjectName"');

  // Other quiz screens keep their own distinct source/section metadata.
  expect(html).toContain('id="n3-quiz-source"');
  expect(html).toContain('id="n3-question-block"');
});


test("shared quiz screens do not display generic instructions above each question", async () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const html = fs.readFileSync(path.resolve(__dirname, "../index.html"), "utf8");
  const app = fs.readFileSync(path.resolve(__dirname, "../app.js"), "utf8");
  expect(html).not.toContain('id="question-kind"');
  expect(app).not.toContain("const QUESTION_KIND_COPY=");
  expect(app).not.toContain('$("#question-kind")');
});
