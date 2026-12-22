const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const nav = html.match(/<nav id="mobile-nav"[\s\S]*?<\/nav>/)?.[0] || "";

if (!nav) throw new Error("Mobile bottom navigation is missing");
if (!/<button data-screen="tests"[^>]*>\s*<img[^>]*src="assets\/tests-button-transparent\.png"/.test(nav)) {
  throw new Error("Exams navigation must use the existing red Exams artwork");
}
if (/data-screen="tests"[^>]*>\s*<svg/.test(nav)) {
  throw new Error("Legacy document icon must not remain on the Exams navigation item");
}
if (!/\.mobile-nav\.visible\s*\{[\s\S]*?background-image:[\s\S]*?linear-gradient\(145deg,#fff 0%,#f0f1ef 48%,#fdfdfc 100%\)/.test(css)) {
  throw new Error("Bottom navigation must have its white marble finish");
}
console.log("Bottom navigation marble and Exams artwork checks passed.");

const testPosition = nav.indexOf('data-screen="tests"');
const statsPosition = nav.indexOf('data-screen="progress"');
if (testPosition < 0 || statsPosition < 0 || testPosition > statsPosition) {
  throw new Error("Tests artwork must appear in the central third position of the bottom navigation");
}
if (!/body\\[data-theme="night"\\] #mobile-nav\\.mobile-nav\\.visible[\\s\\S]*?background-color:#fbfbfa!important/.test(css)) {
  throw new Error("Night theme must not override the white marble bottom navigation");
}
