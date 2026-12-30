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
  await expect(page.locator("#screen-dashboard .player-shortcut-item")).toHaveCount(3);
}

async function collectDashboardStyles(page, rootSelector) {
  return page.locator(rootSelector).evaluate(root => {
    const selectors = [
      ".player-summary-card",
      ".dashboard-avatar",
      ".player-summary-copy",
      ".player-card-actions",
      ".player-card-actions .profile-detail-btn",
    ];
    const properties = [
      "display", "gap", "padding", "backgroundColor",
      "backgroundImage", "borderTopColor", "borderTopLeftRadius", "boxShadow",
      "width", "height", "minHeight", "fontSize", "color"
    ];
    return {
      parts: selectors.map(selector => {
        const element = root.querySelector(selector);
        if (!element) return { selector, missing: true };
        const style = getComputedStyle(element);
        return {
          selector,
          style: Object.fromEntries(properties.map(property => [property, style[property]])),
          box: (() => { const rect = element.getBoundingClientRect(); return { width: Math.round(rect.width * 100) / 100, height: Math.round(rect.height * 100) / 100 }; })()
        };
      }),
      shortcutHints: [...root.querySelectorAll(".player-shortcut-hint")].map(node => node.textContent.trim()),
      honoraryRole: root.querySelector('[id$="dashboard-honorary-title"]')?.getAttribute("role"),
      honoraryLabel: root.querySelector('[id$="dashboard-honorary-title"]')?.getAttribute("aria-label")
    };
  });
}

test("中級1 and 中級2 share player-card structure, shortcut captions and computed styling", async ({ page }) => {
  await prepareDashboard(page);
  await page.setViewportSize({ width: 1366, height: 900 });

  const first = await collectDashboardStyles(page, "#screen-dashboard");
  await page.locator("#screen-dashboard .course-switcher [data-course='2']").click();
  await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
  const second = await collectDashboardStyles(page, "#screen-dashboard-chuukyu2");

  expect(first.parts.every(part => !part.missing)).toBe(true);
  expect(second.parts.every(part => !part.missing)).toBe(true);
  expect(second.parts).toEqual(first.parts);
  expect(second.shortcutHints).toEqual(first.shortcutHints);
  expect(second.shortcutHints).toHaveLength(3);
  expect(second.honoraryRole).toBe("button");
  expect(second.honoraryLabel).toBe(first.honoraryLabel);
});

test("the 中級2 course selector switches to its own dashboard without changing the 中級1 screen", async ({ page }) => {
  await prepareDashboard(page);
  await page.locator("#screen-dashboard .course-switcher [data-course='2']").click();
  await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
  await expect(page.locator("#screen-dashboard")).not.toHaveClass(/active/);
  await expect(page.locator("#screen-dashboard-chuukyu2 .player-shortcut-item")).toHaveCount(3);
});

test("中級2 player medallion displays the New Gen avatar after asynchronous avatar rendering", async ({ page }) => {
  await prepareDashboard(page);
  await page.locator("#screen-dashboard .course-switcher [data-course='2']").click();
  await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
  const avatar = page.locator("#screen-dashboard-chuukyu2 #chuukyu2-dashboard-avatar");
  await expect(avatar.locator(".avatar-3d")).toBeVisible({ timeout: 15_000 });
  const artwork = avatar.locator(".new-gen-avatar-art");
  await expect(artwork).toBeVisible({ timeout: 15_000 });
  // Visibility alone is insufficient: cloned canvas elements lose their bitmap.
  // Require the 中級2 canvas to finish an independent New Gen render.
  const canvas = artwork.locator("canvas.new-gen-avatar-canvas");
  await expect(canvas).toHaveAttribute("data-new-gen-avatar-ready", "true", { timeout: 15_000 });
  await expect(canvas).toHaveAttribute("data-new-gen-avatar-ready-expression", "neutral");
});

test("player shortcut buttons and illustrations are compact on both course dashboards", async ({ page }) => {
  await prepareDashboard(page);
  for (const root of ["#screen-dashboard", "#screen-dashboard-chuukyu2"]) {
    if (root === "#screen-dashboard-chuukyu2") {
      await page.locator("#screen-dashboard .course-switcher [data-course='2']").click();
      await expect(page.locator(root)).toHaveClass(/active/);
    }
    const firstButton = page.locator(root + " .player-shortcut-item > .profile-detail-btn").first();
    const icon = firstButton.locator(".player-shortcut-icon");
    await expect.poll(async () => firstButton.evaluate(el => Math.round(el.getBoundingClientRect().height))).toBe(44);
    await expect.poll(async () => icon.evaluate(el => Math.round(el.getBoundingClientRect().width))).toBe(32);
    const gap = await page.locator(root + " .player-shortcut-item").first().evaluate(el => getComputedStyle(el).gap);
    expect(gap).toBe("1px");
  }
});
