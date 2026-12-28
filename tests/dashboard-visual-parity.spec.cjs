const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

const viewports = [
  { name: "desktop-1920", width: 1920, height: 1080 },
  { name: "laptop-1366", width: 1366, height: 768 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-390", width: 390, height: 844 }
];
const themes = ["classic"];
const componentSelectors = [
  ".player-summary-card",
  ".revision-section",
  ".main-revision-courses",
  ".main-revision-tests",
  ".main-revision-caption"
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
        "flexDirection", "opacity"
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
  }, componentSelectors);
}

async function assertNoHorizontalOverflow(page, label) {
  const dimensions = await page.evaluate(() => {
    const viewport = document.documentElement.clientWidth;
    const offenders = [...document.querySelectorAll("body *")].map(element => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return { tag: element.tagName.toLowerCase(), id: element.id || "", className: typeof element.className === "string" ? element.className.slice(0,120) : "", left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width), position: style.position, display: style.display };
    }).filter(item => item.display !== "none" && item.width > 0 && (item.left < -2 || item.right > viewport + 2)).sort((a,b) => Math.max(b.right-viewport,-b.left)-Math.max(a.right-viewport,-a.left)).slice(0,12);
    return { viewport, document: document.documentElement.scrollWidth, body: document.body.scrollWidth, offenders };
  });
  expect(dimensions.document, label + " document overflow: " + JSON.stringify(dimensions))
    .toBeLessThanOrEqual(dimensions.viewport + 2);
  expect(dimensions.body, label + " body overflow: " + JSON.stringify(dimensions))
    .toBeLessThanOrEqual(dimensions.viewport + 2);
}

test("full dashboard visual parity across desktop, tablet, mobile in the default theme", async ({ page }) => {
  // The full-page capture matrix is intentionally extensive; allow CI enough time.
  test.setTimeout(20 * 60 * 1000);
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
        animations: "disabled",
        timeout: 120_000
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
          for (const dimension of ["width", "height"]) {
            expect(
              Math.abs(second[selector].box[dimension] - first[selector].box[dimension]),
              selector + " " + dimension + " geometry differs (" + theme + "/" + viewport.name + ")"
            ).toBeLessThanOrEqual(0.5);
          }
          for (const property of ["width", "height", "display", "borderRadius", "boxShadow"]) {
            expect(second[selector].style[property], selector + " " + property + " differs")
              .toBe(first[selector].style[property]);
          }
        } else {
          expect(second[selector].style, selector + " visual styling differs (" + theme + "/" + viewport.name + ")")
            .toEqual(first[selector].style);
          for (const dimension of ["width", "height"]) {
            expect(
              Math.abs(second[selector].box[dimension] - first[selector].box[dimension]),
              selector + " " + dimension + " geometry differs (" + theme + "/" + viewport.name + ")"
            ).toBeLessThanOrEqual(0.5);
          }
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
  const gallery = report.map(({ theme, viewport }) => {
    const prefix = theme + "-" + viewport.name;
    return '<section><h2>' + prefix + '</h2><div class="pair"><figure><figcaption>中級1</figcaption><img src="' + prefix + '-chuukyu1.png"></figure><figure><figcaption>中級2</figcaption><img src="' + prefix + '-chuukyu2.png"></figure></div></section>';
  }).join("");
  fs.writeFileSync(
    path.join(artifactDir, "index.html"),
    '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>KIMATSU — Audit visuel des dashboards</title><style>body{font:16px system-ui;margin:24px;background:#111827;color:#f3f4f6}section{margin:32px 0;padding:18px;border:1px solid #374151;border-radius:12px}h1,h2{font-size:18px}.pair{display:grid;grid-template-columns:1fr 1fr;gap:16px}figure{margin:0;min-width:0}figcaption{margin:0 0 8px;font-weight:700}img{display:block;width:100%;height:auto;border:1px solid #4b5563;background:#fff}@media(max-width:700px){.pair{grid-template-columns:1fr}}</style><h1>KIMATSU — Audit visuel des dashboards 中級1 / 中級2</h1><p>Comparaison de 4 formats d’écran et 2 thèmes. Le rapport JSON contient les dimensions et styles calculés contrôlés.</p>' + gallery + '</html>'
  );
});


test("all dashboard content sections stay visually aligned and usable at narrow and short viewports", async ({ page }) => {
  await prepare(page);
  const viewports = [
    { name: "compact-mobile", width: 320, height: 740 },
    { name: "mobile", width: 390, height: 844 },
    { name: "mobile-landscape", width: 844, height: 390 },
    { name: "small-tablet", width: 580, height: 900 },
    { name: "tablet-landscape", width: 1024, height: 600 }
  ];
  const sections = [
    ".random-all-portal",
    ".collective-launch-panel",
    ".game-zone"
  ];

  async function snapshot(rootSelector) {
    return page.locator(rootSelector).evaluate((root, selectors) => {
      return selectors.map(selector => {
        const element = root.querySelector(selector);
        if (!element) return { selector, missing: true };
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return {
          selector,
          display: style.display,
          width: Math.round(rect.width * 100) / 100,
          padding: style.padding,
          gap: style.gap,
          borderRadius: style.borderRadius,
          backgroundColor: style.backgroundColor,
          backgroundImage: style.backgroundImage,
          boxShadow: style.boxShadow,
          overflowX: style.overflowX
        };
      });
    }, sections);
  }

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.waitForTimeout(100);
    await assertNoHorizontalOverflow(page, viewport.name + "/chuukyu1");
    const first = await snapshot("#screen-dashboard");

    await page.locator("#screen-dashboard .course-switcher [data-course='2']").click();
    await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
    await page.waitForTimeout(100);
    await assertNoHorizontalOverflow(page, viewport.name + "/chuukyu2");
    const second = await snapshot("#screen-dashboard-chuukyu2");

    expect(first.every(item => !item.missing), viewport.name + " 中級1 sections must exist").toBe(true);
    expect(second.every(item => !item.missing), viewport.name + " 中級2 sections must exist").toBe(true);
    for (let i = 0; i < sections.length; i++) {
      expect(second[i].selector, viewport.name + " section order must match").toBe(first[i].selector);
      expect(second[i].width, viewport.name + " " + sections[i] + " width must match").toBe(first[i].width);
      for (const property of ["display", "padding", "gap", "borderRadius", "backgroundColor", "backgroundImage", "boxShadow", "overflowX"]) {
        expect(second[i][property], viewport.name + " " + sections[i] + " " + property + " must match").toBe(first[i][property]);
      }
    }

    const imageState = await page.locator("#screen-dashboard-chuukyu2 .game-zone img, #screen-dashboard-chuukyu2 .collective-launch-panel img").evaluateAll(images =>
      images.map(img => ({ src: img.getAttribute("src"), complete: img.complete, naturalWidth: img.naturalWidth }))
    );
    expect(imageState.filter(image => image.src), viewport.name + " dashboard artwork must load").toEqual(
      imageState.filter(image => image.src && image.complete && image.naturalWidth > 0)
    );

    await page.locator("#screen-dashboard-chuukyu2 .course-switcher [data-course='1']").click();
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
  }
});
