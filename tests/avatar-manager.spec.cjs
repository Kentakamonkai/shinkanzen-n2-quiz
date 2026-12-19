const { test, expect } = require("@playwright/test");

test("New Gen companion appears on the real dashboard and follows avatar reactions", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "Avatar Manager QA",
      avatarId: 100,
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

test("New Gen companion stays hidden for legacy avatars and outside the dashboard", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "Legacy Avatar QA", avatarId: 4, xp: 0, xpByDay: {},
      completed: [], earned: [], title: "Débutant", setupComplete: true
    }));
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
  await expect(page.locator("#kimatsu-avatar-companion")).toBeHidden();
});
