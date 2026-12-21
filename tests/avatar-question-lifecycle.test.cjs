const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
test("all quiz engines signal when a new question is rendered", () => { for (const [file,marker] of [["app.js","function renderQuestion()"],["n3.js","function renderQuestion()"],["theme-betsu.js","function render()"],["kanji-study.js","function draw()"]]) { const s=read(file),i=s.indexOf(marker); assert.notEqual(i,-1); assert.ok(s.slice(i,i+500).includes("kimatsu:avatar-question-started"),file); } });
test("quiz exits reset the companion without replacing normal completion", () => { const app=read("app.js"); assert.ok(app.includes("leavingQuiz") && app.includes("kimatsu:avatar-session-exited")); assert.ok(app.includes('["quiz","result","n3-quiz","n3-result"]')); assert.ok(app.includes('activeScreenId==="screen-theme-betsu"')); const theme=read("theme-betsu.js"); assert.ok(theme.includes('window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-exited"))')); const kanji=read("kanji-study.js"); assert.ok(kanji.includes('if(v!=="quiz"&&!$("kanji-quiz-view").classList.contains("hidden"))window.dispatchEvent(new CustomEvent("kimatsu:avatar-session-exited"))')); });
