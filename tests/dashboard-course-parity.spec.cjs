const { test, expect } = require("@playwright/test");

async function prepareDashboard(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "Dashboard parity audit",
      avatarId: 100,
      avatarCatalogVersion: "2026-12-new-gen-v1",
      xp: 120,
      xpByDay: {},
      completed: [],
      earned: [],
      title: "Débutant",
      setupComplete: true
    }));
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await expect(page.locator("#screen-dashboard-chuukyu2")).toBeAttached();
  await expect.poll(() => page.locator("#screen-dashboard-chuukyu2 .player-shortcut-item").count()).toBe(3);
}

test("中級1 and 中級2 share player-card structure, shortcut captions and computed styling", async ({ page }) => {
  await prepareDashboard(page);
  await page.setViewportSize({ width: 1366, height: 900 });

  const result = await page.evaluate(() => {
    const roots = [
      document.querySelector("#screen-dashboard"),
      document.querySelector("#screen-dashboard-chuukyu2")
    ];
    const selectors = [
      ".player-summary-card",
      ".dashboard-avatar",
      ".player-summary-copy",
      ".player-card-actions",
      ".player-card-actions .profile-detail-btn",
      ".dashboard-quick-links",
      ".dashboard-quick-links .dashboard-quick-link"
    ];
    const properties = [
      "display", "gridTemplateColumns", "gap", "padding", "backgroundColor",
      "backgroundImage", "borderTopColor", "borderTopLeftRadius", "boxShadow",
      "width", "height", "minHeight", "fontSize", "color"
    ];
    return roots.map(root => ({
      sharedClass: root.classList.contains("dashboard-screen--shared"),
      parts: selectors.map(selector => {
        const element = root.querySelector(selector);
        if (!element) return { selector, missing: true };
        const style = getComputedStyle(element);
        return {
          selector,
          style: Object.fromEntries(properties.map(property => [property, style[property]]))
        };
      }),
      shortcutHints: [...root.querySelectorAll(".player-shortcut-hint")].map(node => node.textContent.trim()),
      honoraryRole: root.querySelector('[id$="dashboard-honorary-title"]')?.getAttribute("role"),
      honoraryLabel: root.querySelector('[id$="dashboard-honorary-title"]')?.getAttribute("aria-label")
    }));
  });

  expect(result[0].sharedClass).toBe(true);
  expect(result[1].sharedClass).toBe(true);
  expect(result[0].parts.every(part => !part.missing)).toBe(true);
  expect(result[1].parts.every(part => !part.missing)).toBe(true);
  expect(result[1].parts).toEqual(result[0].parts);
  expect(result[1].shortcutHints).toEqual(result[0].shortcutHints);
  expect(result[1].shortcutHints).toHaveLength(3);
  expect(result[1].honoraryRole).toBe("button");
  expect(result[1].honoraryLabel).toBe(result[0].honoraryLabel);
});

test("the 中級2 course selector switches to its own dashboard without changing the 中級1 screen", async ({ page }) => {
  await prepareDashboard(page);
  await page.locator("#screen-dashboard-chuukyu2 .course-switcher [data-course='2']").click();
  await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
  await expect(page.locator("#screen-dashboard")).not.toHaveClass(/active/);
  await expect(page.locator("#screen-dashboard-chuukyu2 .player-shortcut-item")).toHaveCount(3);
});
