const { test, expect } = require("@playwright/test");

async function openProfile(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "Avatar Manager QA",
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
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
  const companion = page.locator("#kimatsu-avatar-companion");
  await expect(companion).toBeVisible({ timeout: 15000 });
  await expect.poll(() => companion.locator("canvas").getAttribute("data-new-gen-avatar-ready")).toBe("true");
  return companion;
}

test("New Gen companion appears on the dashboard and follows all six approved expressions", async ({ page }) => {
  const companion = await openProfile(page);
  for (const expression of ["neutral", "happy", "surprised", "sad", "angry", "cheering"]) {
    await page.evaluate(expression => {
      window.dispatchEvent(new CustomEvent("kimatsu:avatar-reaction", {
        detail: { avatarId: 100, expression, wrongStreak: expression === "angry" ? 3 : 0, kind: "audit" }
      }));
    }, expression);
    await expect(companion).toHaveAttribute("data-expression", expression);
    await expect.poll(() => companion.locator("canvas").getAttribute("data-new-gen-avatar-ready-expression")).toBe(expression);
  }
});

test("New Gen companion remains visible on Tests and Settings screens", async ({ page }) => {
  const companion = await openProfile(page);
  await page.locator("#dashboard-tests-btn").click();
  await expect(page.locator("#screen-tests")).toHaveClass(/active/);
  await expect(companion).toBeVisible();

  await page.locator("#settings-open").click();
  await expect(page.locator("#screen-settings")).toHaveClass(/active/);
  await expect(companion).toBeVisible();
});

test("New Gen companion remains visible during a quiz and after returning home", async ({ page }) => {
  const companion = await openProfile(page);
  await page.locator("#dashboard-tests-btn").click();
  await expect(page.locator("#screen-tests")).toHaveClass(/active/);
  await page.locator("#dashboard-start").click();
  await expect(page.locator("#screen-n2-world")).toHaveClass(/active/);

  // Exercise the real N2 test flow: select every chapter, then start a 25-question session.
  await page.evaluate(() => window.KIMATSUAvatarManager.setExpression("angry", 100));
  for (const chapter of await page.locator("#n2-chapter-grid [data-n2-block]").all()) await chapter.click();
  await expect(page.locator("#n2-start-test")).toBeEnabled();
  await page.locator("#n2-start-test").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(companion).toBeVisible();
  await expect(companion).toHaveAttribute("data-expression", "neutral");

  // The N2 clean interface deliberately hides manual pause/save controls.
  // Verify the companion remains mounted when leaving the quiz instead.
  await page.locator("#global-home-btn").click();
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
  await expect(companion).toBeVisible();
});

test("New Gen companion stays hidden when there is no valid player avatar", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "No Avatar QA", avatarId: null, xp: 0, xpByDay: {},
      completed: [], earned: [], title: "Débutant", setupComplete: false
    }));
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#kimatsu-avatar-companion")).toBeHidden();
});

test("session completion has priority over late answer events until the next session starts", async ({ page }) => {
  const companion = await openProfile(page);
  await page.evaluate(() => {
    window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-completed", {
      detail: { avatarId: 100, message: "頑張って" }
    }));
    window.dispatchEvent(new CustomEvent("kimatsu:avatar-reaction", {
      detail: { avatarId: 100, expression: "sad", wrongStreak: 1, kind: "late-answer" }
    }));
  });
  await expect(companion).toHaveAttribute("data-expression", "cheering");

  await page.evaluate(() => {
    window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-started", {
      detail: { avatarId: 100, wrongStreak: 0 }
    }));
    window.dispatchEvent(new CustomEvent("kimatsu:avatar-reaction", {
      detail: { avatarId: 100, expression: "angry", wrongStreak: 2, kind: "invalid-threshold" }
    }));
  });
  await expect(companion).toHaveAttribute("data-expression", "neutral");

  await page.evaluate(() => window.dispatchEvent(new CustomEvent("kimatsu:avatar-reaction", {
    detail: { avatarId: 100, expression: "angry", wrongStreak: 3, kind: "three-errors" }
  })));
  await expect(companion).toHaveAttribute("data-expression", "angry");
});

test("contextual companion dialogue is reserved for milestones, comebacks, first errors and persistent difficulty", async ({ page }) => {
  const companion = await openProfile(page);
  const bubble = companion.locator(".kimatsu-avatar-dialogue");
  const send = async (expression, kind, wrongStreak = 0) => page.evaluate(({ expression, kind, wrongStreak }) => {
    window.dispatchEvent(new CustomEvent("kimatsu:avatar-reaction", {
      detail: { avatarId: 100, expression, kind, wrongStreak }
    }));
  }, { expression, kind, wrongStreak });

  await page.evaluate(() => window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-started", { detail: { avatarId: 100 } })));
  await send("happy", "correct");
  await expect(bubble).toBeVisible();
  await expect(bubble).toContainText("Bien joué");

  await expect(bubble).toBeHidden({ timeout: 7000 });
  await send("happy", "correct");
  await expect(bubble).toBeHidden();

  await send("happy", "correct");
  await send("happy", "correct");
  await send("happy", "correct");
  await expect(bubble).toBeVisible();

  await page.evaluate(() => window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-started", { detail: { avatarId: 100 } })));
  await send("sad", "incorrect", 1);
  await expect(bubble).toBeVisible();
  await expect(bubble).toContainText("Pas loin");
  await expect(bubble).toBeHidden({ timeout: 7000 });
  await send("sad", "incorrect", 2);
  await expect(bubble).toBeHidden();
  await send("angry", "incorrect", 3);
  await expect(bubble).toBeVisible();

  await page.evaluate(() => window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-started", { detail: { avatarId: 100 } })));
  await send("neutral", "skipped", 0);
  await expect(bubble).toBeVisible();
});
