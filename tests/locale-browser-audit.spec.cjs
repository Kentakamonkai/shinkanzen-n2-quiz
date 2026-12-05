"use strict";

const { test, expect } = require("@playwright/test");

const locales = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "Locale Audit",
      avatarId: 4,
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
