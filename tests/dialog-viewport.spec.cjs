const { test, expect } = require("@playwright/test");

const viewports = [
  { name: "desktop", width: 1366, height: 768 },
  { name: "mobile", width: 390, height: 844 },
  { name: "short-landscape", width: 844, height: 390 }
];

for (const viewport of viewports) {
  test(`quiz dialogs stay centered in the viewport (${viewport.name})`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.addInitScript(() => {
      localStorage.setItem("shinkanzenN2Language", "fr");
      localStorage.setItem("n2-experience-mode-v1", "personalized");
      localStorage.setItem("kimatsu-active-course", "1");
      localStorage.setItem("n2-player-profile-v1", JSON.stringify({
        name: "Dialog viewport audit",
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

    // Reproduce the transformed screen context that previously trapped fixed overlays.
    await page.locator("#screen-quiz").evaluate(element => {
      element.classList.add("active");
      element.style.transform = "translateY(7px)";
    });

    for (const id of ["restart-dialog", "repeat-question-reason"]) {
      const geometry = await page.evaluate(dialogId => {
        const dialog = document.getElementById(dialogId);
        dialog.classList.remove("hidden");
        dialog.setAttribute("aria-hidden", "false");
        const card = dialog.querySelector(".dialog-card");
        const rect = card.getBoundingClientRect();
        return {
          parentTag: dialog.parentElement.tagName,
          position: getComputedStyle(dialog).position,
          top: rect.top,
          right: rect.right,
          bottom: rect.bottom,
          left: rect.left,
          centerY: (rect.top + rect.bottom) / 2,
          centerX: (rect.left + rect.right) / 2,
          viewportWidth: innerWidth,
          viewportHeight: innerHeight,
          cardHeight: rect.height
        };
      }, id);

      expect(geometry.parentTag, id + " must be portaled directly under body").toBe("BODY");
      expect(geometry.position, id + " must use viewport positioning").toBe("fixed");
      expect(geometry.top, id + " must not be below the viewport").toBeGreaterThanOrEqual(0);
      expect(geometry.left, id + " must not overflow left").toBeGreaterThanOrEqual(0);
      expect(geometry.right, id + " must not overflow right").toBeLessThanOrEqual(geometry.viewportWidth + 1);
      expect(geometry.bottom, id + " must not overflow bottom").toBeLessThanOrEqual(geometry.viewportHeight + 1);
      expect(Math.abs(geometry.centerY - geometry.viewportHeight / 2), id + " must remain vertically centered").toBeLessThanOrEqual(3);
      expect(Math.abs(geometry.centerX - geometry.viewportWidth / 2), id + " must remain horizontally centered").toBeLessThanOrEqual(3);

      if (id === "restart-dialog") {
        await page.locator("#restart-cancel").click();
      } else {
        await page.locator("#repeat-question-cancel").click();
      }
      await expect(page.locator("#" + id)).toHaveClass(/hidden/);
    }
  });
}
