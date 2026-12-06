"use strict";
const { test, expect } = require("@playwright/test");

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    if (!localStorage.getItem("n2-player-profile-v1")) {
      localStorage.setItem("n2-player-profile-v1", JSON.stringify({
        name: "Audit Random 02", avatarId: 4, xp: 0, xpByDay: {},
        completed: [], earned: [], title: "Débutant", setupComplete: true
      }));
    }
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
}

test("Random All final results and review points are grouped under all five subjects", async ({ page }) => {
  await prepare(page);
  await page.locator('#random-all-counts [data-random-count="10"]').click();
  await page.locator("#random-all-start").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);

  const initial = await page.evaluate(() => {
    const session = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]")
      .find(item => item.subjectId === "random-all");
    const questions = window.ACTIVE_QUIZ_DATA?.questions || [];
    return { count: session?.order?.length || 0, subjects: [...new Set(questions.map(question => question._randomSubject))] };
  });
  expect(initial.count).toBe(10);
  expect(initial.subjects.slice().sort()).toEqual(["文法N2", "文法N3", "語彙", "テーマ別", "漢字"].sort());

  const missedSubjects = new Set();
  for (let position = 0; position < initial.count; position++) {
    const current = await page.evaluate(() => {
      const session = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]")
        .find(item => item.subjectId === "random-all");
      const question = window.ACTIVE_QUIZ_DATA.questions[session.order[session.index]];
      return { subject: question._randomSubject, answer: question.answer };
    });
    const wrongForSubject = !missedSubjects.has(current.subject);
    const choice = wrongForSubject ? (current.answer + 1) % 4 : current.answer;
    if (wrongForSubject) missedSubjects.add(current.subject);
    await page.locator('#options .option-btn[data-choice="' + choice + '"]').click();
    await page.locator("#next-btn").click();
  }

  await expect(page.locator("#screen-result")).toHaveClass(/active/, { timeout: 20_000 });
  const result = await page.evaluate(() => ({
    chapterSubjects: [...document.querySelectorAll("#chapter-stats .random-result-subject")].map(node => node.dataset.subject),
    reviewSubjects: [...document.querySelectorAll("#mistake-summary .random-review-subject")].map(node => node.dataset.subject),
    reviewText: document.querySelector("#mistake-summary").innerText,
    chapterHeading: document.querySelector("#screen-result .result-panel h2").textContent
  }));
  expect(result.chapterSubjects).toEqual(["文法N2", "文法N3", "語彙", "テーマ別", "漢字"]);
  expect(result.reviewSubjects).toEqual(["文法N2", "文法N3", "語彙", "テーマ別", "漢字"]);
  expect(result.chapterHeading).toBe("Résultats par matière");
  expect(result.reviewText).toMatch(/語彙 · Semaine \d+ · jour \d+/);
});
