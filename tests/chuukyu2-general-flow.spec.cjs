const { test, expect } = require("@playwright/test");

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    localStorage.setItem("kimatsu-active-course", "1");
    localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "中級2 flow audit",
      avatarId: 100,
      avatarCatalogVersion: "2026-12-new-gen-v1",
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
  await page.locator('#screen-dashboard [data-course="2"]').click();
  await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
}

test("中級2 dashboard navigates to Tests and Courses without forcing localStorage", async ({ page }) => {
  await prepare(page);
  await page.locator("#chuukyu2-dashboard-tests-btn").click();
  await expect(page.locator("#screen-tests")).toHaveClass(/active/);
  await expect(page.locator("#dashboard-n3-open")).toBeHidden();
  await expect(page.locator("#dashboard-vocabulary")).toBeHidden();
  await expect(page.locator("#dashboard-start")).toBeVisible();
  await expect(page.locator("#dashboard-kanji")).toBeVisible();
  await expect(page.locator("#dashboard-theme-betsu")).toBeVisible();

  await page.locator("#tests-back").click();
  await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
  await page.locator("#chuukyu2-dashboard-courses-btn").click();
  await expect(page.locator("#screen-courses")).toHaveClass(/active/);
  await page.locator("#courses-back").click();
  await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
});

test("中級2 mini-games and Time Attack never select N3 or independent 語彙", async ({ page }) => {
  await prepare(page);

  await page.locator('#screen-dashboard-chuukyu2 .game-card[data-mode="boss"]').click();
  await expect(page.locator("#mini-game-dialog")).toBeVisible();
  await expect(page.locator("#mini-game-dialog-description")).not.toContainText(/N3|文法N3/);
  await page.locator("#mini-game-dialog-cancel").click();

  await page.locator('#screen-dashboard-chuukyu2 .game-card[data-mode="timed"]').click();
  await expect(page.locator("#mini-game-dialog")).toBeVisible();
  await page.locator("#mini-game-dialog-start").click();
  await expect(page.locator("#screen-timed-select")).toHaveClass(/active/);
  await expect(page.locator('#time-attack-subject-grid [data-time-attack-subject]')).toHaveCount(4);
  await expect(page.locator('[data-time-attack-subject="文法N3"]')).toHaveCount(0);
  await expect(page.locator('[data-time-attack-subject="語彙"]')).toHaveCount(0);
  await page.locator('[data-time-attack-subject="all"]').click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  const subjects = await page.evaluate(() => window.ACTIVE_QUIZ_DATA.questions.map(question => question._randomSubject));
  expect(subjects.length).toBe(10);
  expect(subjects).not.toContain("文法N3");
  expect(subjects).not.toContain("語彙");
  expect(subjects.every(subject => ["文法N2", "テーマ別", "漢字"].includes(subject))).toBeTruthy();
});

test("中級2 companion suggestions stay within available subjects", async ({ page }) => {
  await prepare(page);
  const ids = await page.evaluate(() => {
    const allowed = new Set(["n2", "kanji", "theme"]);
    const selected = [];
    for (let i = 0; i < 30; i++) {
      window.KIMATSUAvatarSuggestions.open();
      selected.push(window.KIMATSUAvatarSuggestions.getSelected());
      window.KIMATSUAvatarSuggestions.close();
    }
    return { selected, allowed: [...allowed] };
  });
  expect(ids.selected.every(id => ids.allowed.includes(id))).toBeTruthy();
});
