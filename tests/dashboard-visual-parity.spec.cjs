const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

const viewports = [
  { name: "desktop-1920", width: 1920, height: 1080 },
  { name: "laptop-1366", width: 1366, height: 768 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-390", width: 390, height: 844 }
];
const themes = ["classic", "night"];
const componentSelectors = [
  ".player-summary-card",
  ".dashboard-quick-links",
  ".revision-section",
  ".main-revision-courses",
  ".main-revision-tests",
  ".main-revision-caption"
];
const styleProperties = [
  "display", "position", "boxSizing", "width", "height", "minHeight",
  "paddingTop", "paddingRight", "paddingBottom", "paddingLeft",
  "marginTop", "marginRight", "marginBottom", "marginLeft",
  "gap", "rowGap", "columnGap", "backgroundColor", "backgroundImage",
  "color", "borderTopWidth", "borderTopStyle", "borderTopColor",
  "borderRadius", "boxShadow", "fontFamily", "fontSize", "fontWeight",
  "lineHeight", "letterSpacing", "textAlign", "alignItems", "justifyContent",
  "gridTemplateColumns", "flexDirection", "opacity"
];

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    localStorage.setItem("kimatsu-active-course", "1");
    localStorage.setItem("n2-player-profile-v1", JSON.stringify({
      name: "Dashboard visual audit",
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

async function setTheme(page, theme) {
  await page.evaluate(value => {
    document.body.setAttribute("data-theme", value);
    const selector = document.querySelector("#settings-theme-select");
    if (selector) selector.value = value;
  }, theme);
  await page.waitForTimeout(100);
}

async function collectComponents(page, rootSelector) {
  return page.locator(rootSelector).evaluate((root, selectors) => {
    const result = {};
    for (const selector of selectors) {
      const element = root.querySelector(selector);
      if (!element) {
        result[selector] = { missing: true };
        continue;
      }
      const computed = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      const properties = [
        "display", "position", "boxSizing", "width", "height", "minHeight",
        "paddingTop", "paddingRight", "paddingBottom", "paddingLeft",
        "marginTop", "marginRight", "marginBottom", "marginLeft",
        "gap", "rowGap", "columnGap", "backgroundColor", "backgroundImage",
        "color", "borderTopWidth", "borderTopStyle", "borderTopColor",
        "borderRadius", "boxShadow", "fontFamily", "fontSize", "fontWeight",
        "lineHeight", "letterSpacing", "textAlign", "alignItems", "justifyContent",
        "gridTemplateColumns", "flexDirection", "opacity"
      ];
      result[selector] = {
        style: Object.fromEntries(properties.map(property => [property, computed[property]])),
        box: {
          width: Math.round(rect.width * 100) / 100,
          height: Math.round(rect.height * 100) / 100
        }
      };
    }
    return result;
  }, selectors);
}

async function assertNoHorizontalOverflow(page, label) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth
  }));
  expect(dimensions.document, label + " document overflow: " + JSON.stringify(dimensions))
    .toBeLessThanOrEqual(dimensions.viewport + 2);
  expect(dimensions.body, label + " body overflow: " + JSON.stringify(dimensions))
    .toBeLessThanOrEqual(dimensions.viewport + 2);
}

test("full dashboard visual parity across desktop, tablet, mobile and light/dark themes", async ({ page }) => {
  await prepare(page);
  const artifactDir = path.join(process.cwd(), "artifacts", "dashboard-parity");
  fs.mkdirSync(artifactDir, { recursive: true });
  const report = [];

  for (const theme of themes) {
    await setTheme(page, theme);
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.waitForTimeout(120);
      await assertNoHorizontalOverflow(page, theme + "/" + viewport.name);

      const first = await collectComponents(page, "#screen-dashboard");
      await page.screenshot({
        path: path.join(artifactDir, theme + "-" + viewport.name + "-chuukyu1.png"),
        fullPage: true,
        animations: "disabled"
      });

      await page.locator("#screen-dashboard .course-switcher [data-course='2']").click();
      await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
      await page.waitForTimeout(120);
      await assertNoHorizontalOverflow(page, theme + "/" + viewport.name + "/chuukyu2");

      const second = await collectComponents(page, "#screen-dashboard-chuukyu2");
      await page.screenshot({
        path: path.join(artifactDir, theme + "-" + viewport.name + "-chuukyu2.png"),
        fullPage: true,
        animations: "disabled"
      });

      for (const selector of componentSelectors) {
        expect(first[selector], selector + " missing on 中級1 (" + theme + "/" + viewport.name + ")").toBeTruthy();
        expect(first[selector].missing, selector + " missing on 中級1").not.toBe(true);
        expect(second[selector], selector + " missing on 中級2 (" + theme + "/" + viewport.name + ")").toBeTruthy();
        expect(second[selector].missing, selector + " missing on 中級2").not.toBe(true);
        if (selector === ".main-revision-courses" || selector === ".main-revision-tests") {
          expect(second[selector].box, selector + " geometry differs (" + theme + "/" + viewport.name + ")")
            .toEqual(first[selector].box);
          for (const property of ["width", "height", "display", "borderRadius", "boxShadow"]) {
            expect(second[selector].style[property], selector + " " + property + " differs")
              .toBe(first[selector].style[property]);
          }
        } else {
          expect(second[selector], selector + " visual styling differs (" + theme + "/" + viewport.name + ")")
            .toEqual(first[selector]);
        }
      }

      report.push({
        theme,
        viewport,
        chuukyu1: first,
        chuukyu2: second,
        overflow: "none"
      });

      await page.locator("#screen-dashboard-chuukyu2 .course-switcher [data-course='1']").click();
      await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
    }
  }

  fs.writeFileSync(
    path.join(artifactDir, "dashboard-parity-report.json"),
    JSON.stringify({ themes, viewports, componentSelectors, results: report }, null, 2)
  );
});
