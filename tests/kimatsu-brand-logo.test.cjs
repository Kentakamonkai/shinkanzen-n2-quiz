const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const brandCss = fs.readFileSync(path.join(root, "brand-panda-refresh.css"), "utf8");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

test("KIMATSU header logo is compact, aligned, and uses the approved transparent asset", () => {
  assert.match(html, /assets\/Logo%20kimatsu\.png\?v=20261223-kimatsu-header2/);
  assert.match(brandCss, /header\.topbar \.brand-mark\{[\s\S]*?width:44px!important[\s\S]*?margin-left:-4px/);
  assert.match(brandCss, /header\.topbar \.brand-mark \.brand-logo-image\{[\s\S]*?width:44px!important[\s\S]*?height:44px!important/);
  assert.match(brandCss, /@media\(max-width:680px\)[\s\S]*?width:40px!important/);
});

test("PWA app-drawer icon uses the approved KIMATSU logo and is cache-busted", () => {
  assert.equal(manifest.icons.length, 1);
  assert.equal(manifest.icons[0].src, "./assets/Logo%20kimatsu.png?v=20261223-kimatsu-app-icon2");
  assert.equal(manifest.icons[0].sizes, "1024x1024");
  assert.equal(manifest.icons[0].type, "image/png");
  assert.equal(manifest.icons[0].purpose, "any");
  assert.match(html, /manifest\.webmanifest\?v=20261223-kimatsu-app-icon2/);
  assert.ok(/akamonkai-study-pwa-v[0-9]+/.test(worker));
  assert.match(worker, /Logo kimatsu\.png\?v=20261223-kimatsu-app-icon2/);
});
