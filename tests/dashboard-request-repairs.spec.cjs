const { test, expect } = require("@playwright/test");

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    localStorage.setItem("kimatsu-active-course", "1");
    localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "Dashboard repair audit",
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
}

test("player shortcuts use the Gemini artwork without the old metallic button or medallion", async ({ page }) => {
  await prepare(page);
  for (const root of ["#screen-dashboard", "#screen-dashboard-chuukyu2"]) {
    const buttons = page.locator(root + " .player-card-actions .profile-detail-btn");
    await expect(buttons).toHaveCount(3);
    const imageSources = await buttons.locator(".player-shortcut-icon > img").evaluateAll(images =>
      images.map(image => ({ src: image.getAttribute("src"), loaded: image.complete && image.naturalWidth > 0 }))
    );
    expect(imageSources.every(image => image.loaded)).toBe(true);
    expect(imageSources.map(image => image.src)).toEqual([
      "assets/icons/gemini-stats-chart.svg",
      "assets/icons/gemini-sessions-folder-play.svg",
      "assets/icons/gemini-mistakes-target.svg"
    ]);
    const style = await buttons.first().evaluate(button => {
      const icon = button.querySelector(".player-shortcut-icon");
      const image = icon.querySelector("img");
      const buttonStyle = getComputedStyle(button);
      const iconStyle = getComputedStyle(icon);
      return {
        background: buttonStyle.backgroundColor,
        border: buttonStyle.borderTopWidth,
        shadow: buttonStyle.boxShadow,
        iconWidth: iconStyle.width,
        iconBorder: iconStyle.borderTopWidth,
        imageWidth: getComputedStyle(image).width
      };
    });
    expect(style.background).toBe("rgba(0, 0, 0, 0)");
    expect(style.border).toBe("0px");
    expect(style.shadow).toBe("none");
    expect(style.iconWidth).toBe("64px");
    expect(style.iconBorder).toBe("0px");
    expect(style.imageWidth).toBe("60px");
  }
});

test("main revisions stack Cours then Tests with each caption immediately below its artwork", async ({ page }) => {
  await prepare(page);
  for (const root of ["#screen-dashboard", "#screen-dashboard-chuukyu2"]) {
    const layout = await page.locator(root + " .main-revisions-actions").evaluate(actions => {
      const choices = [...actions.querySelectorAll(".main-revision-choice")];
      return {
        direction: getComputedStyle(actions).flexDirection,
        labels: choices.map(choice => choice.querySelector(".main-revision-button")?.getAttribute("aria-label")),
        captions: choices.map(choice => choice.querySelector(".main-revision-caption")?.textContent.trim()),
        order: choices.map(choice => {
          const button = choice.querySelector(".main-revision-button").getBoundingClientRect();
          const caption = choice.querySelector(".main-revision-caption").getBoundingClientRect();
          return { buttonBottom: button.bottom, captionTop: caption.top };
        })
      };
    });
    expect(layout.direction).toBe("column");
    expect(layout.labels).toEqual(["Cours", "Tests"]);
    expect(layout.captions.every(Boolean)).toBe(true);
    for (const item of layout.order) expect(item.captionTop).toBeGreaterThanOrEqual(item.buttonBottom - 1);
  }
});

test("mini-game cards open a real fixed launch dialog and start a quiz on both courses", async ({ page }) => {
  await prepare(page);
  const dialog = page.locator("#mini-game-dialog");

  await page.locator('#screen-dashboard .game-card[data-mode="boss"]').click();
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate(element => element.parentElement === document.body)).toBe(true);
  await expect(dialog).toHaveCSS("position", "fixed");
  await expect(page.locator("#mini-game-dialog-start")).toBeVisible();
  await page.locator("#mini-game-dialog-cancel").click();
  await expect(dialog).toBeHidden();

  await page.locator('#screen-dashboard .course-switcher [data-course="2"]').click();
  await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
  await page.locator('#screen-dashboard-chuukyu2 .game-card[data-mode="boss"]').click();
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate(element => element.parentElement === document.body)).toBe(true);
  await expect(dialog).toHaveCSS("position", "fixed");
  await page.locator("#mini-game-dialog-start").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
});
