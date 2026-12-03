const { test, expect } = require("@playwright/test");

const viewports = [
  { name: "desktop-1920", width: 1920, height: 1080 },
  { name: "laptop-1366", width: 1366, height: 768 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-390", width: 390, height: 844 }
];

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "Audit Playwright",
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

async function screenshot(page, name) {
  await page.screenshot({
    path: `artifacts/site-audit/${name}.png`,
    fullPage: true,
    animations: "disabled"
  });
}

async function assertNoHorizontalOverflow(page, label) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth
  }));
  expect(
    dimensions.document,
    `${label}: document horizontal overflow (${JSON.stringify(dimensions)})`
  ).toBeLessThanOrEqual(dimensions.viewport + 2);
  expect(
    dimensions.body,
    `${label}: body horizontal overflow (${JSON.stringify(dimensions)})`
  ).toBeLessThanOrEqual(dimensions.viewport + 2);
}

test("site boots without uncaught JavaScript errors or missing local assets", async ({ page }) => {
  const pageErrors = [];
  const localFailures = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("requestfailed", request => {
    if (request.url().startsWith("http://127.0.0.1:4173/")) {
      localFailures.push(`${request.url()} — ${request.failure()?.errorText || "request failed"}`);
    }
  });
  page.on("response", response => {
    if (response.url().startsWith("http://127.0.0.1:4173/") && response.status() >= 400) {
      localFailures.push(`${response.status()} ${response.url()}`);
    }
  });

  await prepare(page);
  await page.waitForTimeout(1200);
  await expect(page.locator("#dashboard-greeting")).toContainText("Audit Playwright");
  await expect(page.locator("#revision-grid, .revision-grid")).toBeVisible();
  await screenshot(page, "dashboard-desktop");

  expect(pageErrors, "Uncaught JavaScript errors").toEqual([]);
  expect(localFailures, "Failed or missing local files").toEqual([]);
});

test("dashboard layout stays within all target viewport widths", async ({ page }) => {
  await prepare(page);
  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.waitForTimeout(150);
    await assertNoHorizontalOverflow(page, viewport.name);
    await screenshot(page, `dashboard-${viewport.name}`);
  }
});

test("N2 selection, quiz answer feedback and progression work", async ({ page }) => {
  await prepare(page);
  await page.locator("#dashboard-start").click();
  await expect(page.locator("#screen-n2-world")).toHaveClass(/active/);
  await expect(page.locator("[data-n2-block]")).toHaveCount(8);
  await screenshot(page, "n2-chapter-selection");

  for (const block of await page.locator("[data-n2-block]").all()) await block.click();
  await expect(page.locator("#n2-start-test")).toBeEnabled();
  await page.locator("#n2-start-test").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).not.toBeEmpty();
  await expect(page.locator("#options button").first()).toBeVisible();
  await screenshot(page, "n2-quiz");

  await page.locator("#options button").first().click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#next-btn")).toBeVisible();
  await page.locator("#next-btn").click();
  await expect(page.locator("#question-prompt")).not.toBeEmpty();
});

test("N3 chapter selection and quiz can be started", async ({ page }) => {
  await prepare(page);
  await page.locator("#dashboard-n3-open").click();
  await expect(page.locator("#screen-n3-world")).toHaveClass(/active/);
  await expect(page.locator("[data-n3-block]")).toHaveCount(9);
  await screenshot(page, "n3-chapter-selection");

  for (const block of await page.locator("[data-n3-block]").all()) await block.click();
  await expect(page.locator("#n3-start-test")).toBeEnabled();
  await page.locator("#n3-start-test").click();
  await expect(page.locator("#screen-n3-quiz")).toHaveClass(/active/);
  await expect(page.locator("#n3-question-prompt")).not.toBeEmpty();
  await expect(page.locator("#n3-question-choices button").first()).toBeVisible();
  await screenshot(page, "n3-quiz");
});

test("vocabulary selector renders its days and session controls", async ({ page }) => {
  await prepare(page);
  await page.locator("#dashboard-vocabulary").click();
  await expect(page.locator("#screen-vocabulary")).toHaveClass(/active/);
  await expect(page.locator("[data-vocab-day]").first()).toBeVisible();
  await expect(page.locator("#vocab-select-all")).toBeVisible();
  await page.locator("#vocab-select-all").click();
  await expect(page.locator("[data-vocab-day][aria-pressed='true']")).not.toHaveCount(0);
  await screenshot(page, "vocabulary-selection");
});

test("theme-by-theme categories, chapter selection and practice work", async ({ page }) => {
  await prepare(page);
  await page.locator("#dashboard-theme-betsu").click();
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await expect(page.locator("[data-theme-cat]")).toHaveCount(3);
  await screenshot(page, "theme-categories");

  await page.locator("[data-theme-cat='grammar']").click();
  await expect(page.locator("#theme-chapter-panel")).toBeVisible();
  await page.locator("[data-theme-ch='all']").click();
  await expect(page.locator("#theme-selection-start")).toBeEnabled();
  await page.locator("#theme-selection-start").click();
  await expect(page.locator("#theme-practice-panel")).toBeVisible();
  await expect(page.locator("#theme-question-prompt")).not.toBeEmpty();
  await screenshot(page, "theme-practice");
});

test("kanji range selection and flashcard answer flow work", async ({ page }) => {
  await prepare(page);
  await page.locator("#dashboard-kanji").click();
  await expect(page.locator("#screen-kanji-study")).toHaveClass(/active/);
  await expect(page.locator("[data-range]")).toHaveCount(6);
  await screenshot(page, "kanji-home");

  await page.locator("[data-range='0']").click();
  await expect(page.locator("#kanji-start-selected")).toBeEnabled();
  page.once("dialog", dialog => dialog.accept());
  await page.locator("#kanji-start-selected").click();
  await expect(page.locator("#kanji-quiz-view")).toBeVisible();
  await expect(page.locator("#kanji-card-kanji")).not.toBeEmpty();
  await screenshot(page, "kanji-flashcard");

  await page.locator("#kanji-reveal-answer").click();
  await expect(page.locator("#kanji-feedback")).toBeVisible();
  await expect(page.locator("#kanji-rating-area")).toBeVisible();
});

test("secondary pages render and settings can change locale", async ({ page }) => {
  await prepare(page);
  const routes = [
    ["#dashboard-profile-btn", "#screen-profile", "profile"],
    ["#dashboard-progress-btn", "#screen-progress", "progress"],
    ["#dashboard-sessions-btn", "#screen-sessions", "sessions"],
    ["#dashboard-countdown-btn", "#screen-countdown", "countdown"],
    ["#dashboard-mistakes-btn", "#screen-mistakes", "mistakes"],
    ["#dashboard-collective-btn", "#screen-collective", "collective"],
    ["#admin-open", "#screen-admin", "admin"]
  ];

  for (const [button, screen, name] of routes) {
    await page.locator(button).click();
    await expect(page.locator(screen)).toHaveClass(/active/);
    await screenshot(page, name);
    await assertNoHorizontalOverflow(page, name);
    await page.locator("#global-home-btn").click();
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
  }

  await page.locator("#settings-open").click();
  await expect(page.locator("#screen-settings")).toHaveClass(/active/);
  await page.locator("#settings-language-select").selectOption("zh-TW");
  await expect(page.locator("html")).toHaveAttribute("lang", /zh/);
  await screenshot(page, "settings-taiwanese-chinese");
});

test("mobile navigation and quiz controls remain reachable", async ({ page }) => {
  await prepare(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await assertNoHorizontalOverflow(page, "mobile-dashboard");
  await page.locator("#dashboard-start").click();
  for (const block of await page.locator("[data-n2-block]").all()) await block.click();
  await page.locator("#n2-start-test").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await assertNoHorizontalOverflow(page, "mobile-n2-quiz");

  await page.locator("#options .option-btn").first().click();
  const next = page.locator("#next-btn");
  await expect(next).toBeVisible();
  const box = await next.boundingBox();
  expect(box, "Next question button should have a measurable position").not.toBeNull();
  expect(box.y + box.height, "Next question button should fit inside the initial mobile viewport").toBeLessThanOrEqual(844);
  await screenshot(page, "mobile-n2-quiz");
});
