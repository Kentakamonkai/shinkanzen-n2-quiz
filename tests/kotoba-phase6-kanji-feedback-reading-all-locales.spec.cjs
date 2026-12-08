const { test, expect } = require("@playwright/test");

const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];
const reviewLabels = {
  fr: "À réviser dans", en: "Review in", vi: "Ôn tập tại",
  "zh-CN": "复习位置", "zh-TW": "複習位置", ko: "복습 위치",
  es: "Repasar en", it: "Ripassa in", ne: "पुनरावृत्ति गर्ने स्थान",
  my: "ပြန်လည်လေ့လာရန်", be: "Паўтарыць у"
};

test("kanji study feedback preserves the active word and reading in all 11 locales", async ({ page }) => {
  for (const locale of locales) {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
    await page.evaluate(locale => {
      localStorage.setItem("shinkanzenN2Language", locale);
      localStorage.removeItem("kanji-study-progress-v1");
      if (!window.setAppLanguage?.(locale) || window.getAppLanguage() !== locale) throw new Error("Could not switch kanji study locale to " + locale);
    }, locale);
    await page.locator("#dashboard-kanji").click();
    await expect(page.locator("#screen-kanji-study")).toBeVisible();

    const fixture = await page.evaluate(() => {
      const source = (window.KANJI_STUDY_DATA || []).find(item =>
        item.word === "昨日" && item.reading === "きのう" && item.step === 2 && item.example
      );
      if (!source) throw new Error("Expected stable kanji fixture 昨日／きのう was not loaded");
      window.KANJI_STUDY_DATA = [JSON.parse(JSON.stringify(source))];
      return { word: source.word, reading: source.reading, example: source.example };
    });

    await page.locator('#kanji-range-grid [data-range="2"]').click();
    page.once("dialog", dialog => dialog.accept());
    await page.locator("#kanji-start-selected").click();
    await expect(page.locator("#kanji-quiz-view")).toBeVisible();

    await page.locator("#kanji-reading-input").fill(fixture.reading);
    await page.locator("#kanji-check-answer").click();
    const feedback = page.locator("#kanji-feedback");
    await expect(feedback).toBeVisible();
    await expect(feedback.locator(".kanji-correct-answer")).toHaveText(fixture.word);
    await expect(feedback.locator("small")).toHaveText(fixture.reading);
    await expect(feedback.locator(".feedback-review-location b")).toHaveText(reviewLabels[locale]);
    await expect(feedback.locator(".feedback-review-location p")).toHaveText("漢字 · ステップ 2");

    if (locale !== locales[locales.length - 1]) {
      await page.evaluate(() => {
        localStorage.removeItem("kanji-study-progress-v1");
        localStorage.removeItem("kanji-study-sessions-v1");
      });
    }
  }
});
