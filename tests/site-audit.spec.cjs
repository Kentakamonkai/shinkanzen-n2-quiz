const { test, expect } = require("@playwright/test");

const viewports = [
  { name: "desktop-1920", width: 1920, height: 1080 },
  { name: "laptop-1366", width: 1366, height: 768 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-390", width: 390, height: 844 }
];

async function prepare(page, activeCourse = "1") {
  await page.addInitScript((courseId) => {
    if (!localStorage.getItem("shinkanzenN2Language")) localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    if (!localStorage.getItem("kimatsu-active-course")) localStorage.setItem("kimatsu-active-course", courseId);
    if (!localStorage.getItem("n2-player-profile-v1")) {
      localStorage.setItem("n2-player-profile-v1", JSON.stringify({
        name: "Audit Playwright",
        avatarId: 100,
        avatarCatalogVersion: "2026-12-new-gen-v1",
        xp: 0,
        xpByDay: {},
        completed: [],
        earned: [],
        title: "Débutant",
        setupComplete: true
      }));
    }
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
}

test("automated browsers are excluded from collective sync and never contact Supabase", async ({ page }) => {
  const supabaseRequests = [];
  page.on("request", request => {
    if (request.url().includes("zrrglzpbuyujvqgvtvah.supabase.co")) {
      supabaseRequests.push(request.url());
    }
  });

  await prepare(page);
  const result = await page.evaluate(async () => ({
    webdriver: navigator.webdriver,
    ready: await window.collectiveSync.ready,
    pending: window.collectiveSync.pendingCount(),
    answer: await window.collectiveSync.recordAnswer(
      { id: "audit-guard-question", _sourceSubject: "grammar" },
      0,
      { sessionId: "audit-guard-session", subjectId: "grammar-n2" }
    ),
    nickname: await window.collectiveSync.setPlayerNickname("Audit Playwright")
  }));

  expect(result.webdriver).toBe(true);
  expect(result.ready).toBe(false);
  expect(result.pending).toBe(0);
  expect(result.answer).toBe(false);
  expect(result.nickname).toBe(false);
  expect(supabaseRequests).toEqual([]);
});

test("N2 extra grammar corrections preserve the target forms and all 11 translations", async ({ page }) => {
  await prepare(page);
  const audit = await page.evaluate(() => {
    const ids = ["n2-extra-04-094", "n2-extra-04-120", "n2-extra-07-197"];
    const expected = {
      "n2-extra-04-094": { grammar: "wo_hajime", prompt: "この会社では、若い社員（　　　）、多くの人が新しい企画に参加している。", answer: "をはじめ" },
      "n2-extra-04-120": { grammar: "dake", prompt: "好きな（　　　）取ってください。", answer: "だけ" },
      "n2-extra-07-197": { grammar: "ni_kakete", prompt: "計算の速さ（　　　）、彼はクラスで一番だ。", answer: "にかけては" }
    };
    const locales = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];
    return ids.map(id => {
      const question = window.GRAMMAR_QUIZ_DATA.questions.find(item => item.id === id);
      const target = expected[id];
      return {
        id,
        found: Boolean(question),
        grammar: question?.grammar,
        prompt: question?.prompt,
        correctChoice: question ? question.choices[question.answer] : null,
        missingLocales: locales.filter(locale => !question?.translations?.[locale]?.trim())
      };
    }).map(row => ({ ...row, expected: expected[row.id] }));
  });
  for (const row of audit) {
    expect(row.found, row.id + " should exist").toBe(true);
    expect(row.grammar, row.id + " should retain its grammar target").toBe(row.expected.grammar);
    expect(row.prompt, row.id + " should use the corrected context").toBe(row.expected.prompt);
    expect(row.correctChoice, row.id + " should retain the intended answer").toBe(row.expected.answer);
    expect(row.missingLocales, row.id + " should have all 11 translations").toEqual([]);
  }
});


async function openTests(page) {
  const testsButton = page.locator("#dashboard-tests-btn");
  if (await testsButton.isVisible()) await testsButton.click();
  await expect(page.locator("#revision-grid, .revision-grid")).toBeVisible();
}

async function prepareFirstTime(page) {
  await page.addInitScript(() => {
    if (!localStorage.getItem("shinkanzenN2Language")) localStorage.setItem("shinkanzenN2Language", "fr");
    localStorage.setItem("n2-experience-mode-v1", "personalized");
    if (!sessionStorage.getItem("n2-first-time-setup-seeded")) {
      localStorage.removeItem("n2-player-profile-v1");
      sessionStorage.setItem("n2-first-time-setup-seeded", "true");
    }
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-onboarding-intro")).toHaveClass(/active/, { timeout: 20_000 });
}

async function screenshot(page, name) {
  await page.screenshot({
    path: `artifacts/site-audit/${name}.png`,
    fullPage: true,
    animations: "disabled"
  });
}

async function assertNoHorizontalOverflow(page, label) {
  const dimensions = await page.evaluate(() => {
    const viewport = document.documentElement.clientWidth;
    const offenders = [...document.querySelectorAll("body *")].map(el => {
      const rect = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return {
        tag: el.tagName.toLowerCase(),
        id: el.id || "",
        className: typeof el.className === "string" ? el.className.slice(0, 100) : "",
        left: Math.round(rect.left * 10) / 10,
        right: Math.round(rect.right * 10) / 10,
        width: Math.round(rect.width * 10) / 10,
        scrollWidth: el.scrollWidth,
        clientWidth: el.clientWidth,
        position: style.position,
        transform: style.transform
      };
    }).filter(item => item.right > viewport + 1 || item.left < -1 || item.scrollWidth > item.clientWidth + 1)
      .sort((a, b) => Math.max(b.right - viewport, b.scrollWidth - b.clientWidth) - Math.max(a.right - viewport, a.scrollWidth - a.clientWidth)).slice(0, 30);
    const pseudo = ["html","body"].flatMap(selector => ["::before","::after"].map(pseudo => {
      const style = getComputedStyle(document.querySelector(selector), pseudo);
      return {selector,pseudo,content:style.content,position:style.position,left:style.left,right:style.right,width:style.width,transform:style.transform};
    }));
    return {
      viewport,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
      root: {htmlClient:document.documentElement.clientWidth,htmlScroll:document.documentElement.scrollWidth,bodyClient:document.body.clientWidth,bodyScroll:document.body.scrollWidth},
      pseudo,
      offenders
    };
  });
  expect(
    dimensions.document,
    `${label}: document horizontal overflow (${JSON.stringify(dimensions)})`
  ).toBeLessThanOrEqual(dimensions.viewport + 2);
  expect(
    dimensions.body,
    `${label}: body horizontal overflow (${JSON.stringify(dimensions)})`
  ).toBeLessThanOrEqual(dimensions.viewport + 2);
}



test("中級2 テーマ別 vocabulary, grammar and kanji resume at the next unanswered question", async ({ page }) => {
  // Three complete end-to-end category cycles exceed Playwright’s 30s default in CI; trace confirms the interactions complete and the aggregate test budget expires during the final reload.
  test.setTimeout(90_000);
  await prepare(page);
  for (const category of ["vocab", "grammar", "kanji"]) {
    if (category !== "vocab") {
      await page.locator('#screen-dashboard-chuukyu2 [data-course="1"]').click();
      await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
    }
    await openTests(page);
    await page.evaluate(() => {
      window.KIMATSU_ACTIVE_COURSE = "2";
      localStorage.setItem("kimatsu-active-course", "2");
    });
    await page.locator("#dashboard-theme-betsu").click();
    await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
    await expect(page.locator("#theme-page-eyebrow")).toContainText("中級2");
    await page.locator('[data-theme-cat="' + category + '"]').click();
    await expect(page.locator("#theme-chapter-panel")).toBeVisible();
    await page.locator('[data-theme-ch="all"]').click();
    await page.locator("#theme-selection-start").click();
    await expect(page.locator("#theme-practice-panel")).toBeVisible();
    await expect(page.locator("#theme-question-prompt")).not.toBeEmpty();


    const correctChoice = await page.evaluate(category => {
      const rows = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
      const session = rows.find(item => item.subjectId === "theme-betsu-" + category && item.courseId === "2");
      const question = session && session.themeQuestionBank[session.order?.[session.index || 0] ?? 0];
      const answerIndex = Number(question && question.answer) || 0;
      return { index: answerIndex, value: question && question.choices[answerIndex] };
    }, category);
    const textAnswer = page.locator("#theme-text-answer");
    if (await textAnswer.isVisible()) {
      await textAnswer.fill(correctChoice.value);
      await page.locator("#theme-inline-check").click();
    } else {
      await page.locator(".theme-option").nth(correctChoice.index).click();
    }
    await expect(page.locator("#theme-feedback")).toBeVisible();

    const saved = await page.evaluate(category => {
      const rows = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
      const session = rows.find(item => item.subjectId === "theme-betsu-" + category && item.courseId === "2");
      if (!session) throw new Error("中級2 theme session was not saved for " + category);
      const next = session.themeQuestionBank[session.order[1]];
      const third = session.themeQuestionBank[session.order[2]];
      const nextAnswerIndex = Number(next && next.answer) || 0;
      return {
        sessionId: session.sessionId,
        courseId: session.courseId,
        themeCourseLevel: session.themeCourseLevel,
        index: session.index,
        answers: session.answers,
        score: session.score,
        expectedNextPrompt: next && next.prompt,
        expectedNextAnswerIndex: nextAnswerIndex,
        expectedNextAnswer: next && next.choices[nextAnswerIndex],
        expectedThirdPrompt: third && third.prompt
      };
    }, category);
    expect(saved.courseId).toBe("2");
    expect(saved.themeCourseLevel).toBe("chuukyu2");
    expect(saved.index).toBe(1);
    expect(saved.answers["0"]).toBeDefined();
    expect(saved.score).toBe(1);
    expect(saved.expectedNextPrompt).toBeTruthy();
    await page.evaluate(sessionId => {
      const rows = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
      const session = rows.find(item => item.sessionId === sessionId);
      session.index = 0;
      localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify(rows));
    }, saved.sessionId);

    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/, { timeout: 20_000 });
    await page.locator("#chuukyu2-dashboard-sessions-btn").click();
    await expect(page.locator("#screen-sessions")).toHaveClass(/active/);
    const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
    await expect(card).toBeVisible();
    await card.locator("summary").click();
    await card.locator('[data-action="resume"]').click();
    await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
    await expect(page.locator("#theme-page-eyebrow")).toContainText("中級2");
    await expect(page.locator("#theme-practice-panel")).toBeVisible();
    await expect(page.locator("#theme-question-prompt")).toContainText(saved.expectedNextPrompt);
    const resumedTextAnswer = page.locator("#theme-text-answer");
    if (await resumedTextAnswer.isVisible()) {
      await resumedTextAnswer.fill(saved.expectedNextAnswer);
      await page.locator("#theme-inline-check").click();
    } else {
      await expect(page.locator(".theme-option").first()).toBeVisible();
      await page.locator(".theme-option").nth(saved.expectedNextAnswerIndex).click();
    }
    await expect(page.locator("#theme-feedback")).toBeVisible();
    const resumedScore = await page.evaluate(category => {
      const rows = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
      return rows.find(item => item.subjectId === "theme-betsu-" + category && item.courseId === "2").score;
    }, category);
    expect(resumedScore).toBe(2);
    await page.locator("#theme-next").click();
    await expect(page.locator("#theme-question-prompt")).toContainText(saved.expectedThirdPrompt);
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/, { timeout: 20_000 });
  }
});

test("site boots without uncaught JavaScript errors or missing local assets", async ({ page }) => {
  const pageErrors = [];
  const localFailures = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("requestfailed", request => {
    if (request.url().startsWith("http://127.0.0.1:4173/")) {
      localFailures.push(`${request.url()} — ${request.failure()?.errorText || "request failed"}`);
    }
  });
  page.on("response", response => {
    if (response.url().startsWith("http://127.0.0.1:4173/") && response.status() >= 400) {
      localFailures.push(`${response.status()} ${response.url()}`);
    }
  });

  await prepare(page);
  await page.waitForTimeout(1200);
  await expect(page.locator("#dashboard-greeting")).toContainText("Audit Playwright");
  await expect(page.locator("#dashboard-courses-btn")).toBeVisible();
  await expect(page.locator("#dashboard-tests-btn")).toBeVisible();
  await expect(page.locator("#revision-grid, .revision-grid")).toBeHidden();
  await screenshot(page, "dashboard-desktop");

  expect(pageErrors, "Uncaught JavaScript errors").toEqual([]);
  expect(localFailures, "Failed or missing local files").toEqual([]);
});

test("dashboard layout stays within all target viewport widths", async ({ page }) => {
  await prepare(page);
  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.waitForTimeout(150);
    await assertNoHorizontalOverflow(page, viewport.name);
    await screenshot(page, `dashboard-${viewport.name}`);
  }
});

test("contextual dictionary opens readable, localized word cards without affecting Kanji", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-start").click();
  for (const block of await page.locator("[data-n2-block]").all()) await block.click();
  await page.locator("#n2-start-test").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect.poll(() => page.evaluate(() => window.contextualDictionary?.size || 0)).toBeGreaterThan(0);

  await page.evaluate(() => {
    const prompt = document.querySelector("#question-prompt");
    prompt.innerHTML = window.contextualDictionary.render("仕事の負担を減らす。");
  });
  const word = page.locator('#question-prompt [data-context-dictionary-term="負担"]');
  await expect(word).toBeVisible();
  await word.click();
  await expect(page.locator(".context-dictionary-dialog")).toBeVisible();
  await expect(page.locator("#context-dictionary-term")).toHaveText("負担");
  await expect(page.locator(".context-dictionary-reading")).toHaveText("ふたん");
  await expect(page.locator(".context-dictionary-definition p")).not.toBeEmpty();
  await page.keyboard.press("Escape");
  await expect(page.locator(".context-dictionary-dialog")).toBeHidden();
});

test("N2 selection, quiz answer feedback and progression work", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-start").click();
  await expect(page.locator("#screen-n2-world")).toHaveClass(/active/);
  await expect(page.locator("[data-n2-block]")).toHaveCount(8);
  await screenshot(page, "n2-chapter-selection");

  for (const block of await page.locator("[data-n2-block]").all()) await block.click();
  await expect(page.locator("#n2-start-test")).toBeEnabled();
  await page.locator("#n2-start-test").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).not.toBeEmpty();
  await expect(page.locator("#options button").first()).toBeVisible();
  await screenshot(page, "n2-quiz");

  await page.locator("#options button").first().click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#next-btn")).toBeVisible();
  await page.locator("#next-btn").click();
  await expect(page.locator("#question-prompt")).not.toBeEmpty();
});

test("N3 chapter selection and quiz can be started", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-n3-open").click();
  await expect(page.locator("#screen-n3-world")).toHaveClass(/active/);
  await expect(page.locator("[data-n3-block]")).toHaveCount(9);
  await screenshot(page, "n3-chapter-selection");

  for (const block of await page.locator("[data-n3-block]").all()) await block.click();
  await expect(page.locator("#n3-start-test")).toBeEnabled();
  await page.locator("#n3-start-test").click();
  await expect(page.locator("#screen-n3-quiz")).toHaveClass(/active/);
  await expect(page.locator("#n3-question-prompt")).not.toBeEmpty();
  await expect(page.locator("#n3-question-choices button").first()).toBeVisible();
  await screenshot(page, "n3-quiz");
});

test("N3 session selector sits beside Start and answer feedback omits contextual why and fixed footnote", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-n3-open").click();
  const selector = page.locator(".n3-session-panel");
  const footer = page.locator(".n3-selection-footer");
  await expect(selector).toBeVisible();
  await expect(selector.locator(".n2-size-options")).toBeVisible();
  await expect(selector.locator("[data-n3-size]")).toHaveCount(4);
  await expect(footer.locator("#n3-start-test")).toBeVisible();
  await expect(page.locator(".n3-session-panel")).toHaveCount(1);
  await expect(page.locator(".n3-quiz-footnote")).toHaveCount(0);

  for (const block of await page.locator("[data-n3-block]").all()) await block.click();
  await page.locator('[data-n3-size="50"]').click();
  await expect(page.locator("#n3-start-test")).toBeEnabled();
  await page.locator("#n3-start-test").click();
  await expect(page.locator("#n3-quiz-progress")).toHaveText("01 / 50");
  await page.locator("#n3-question-choices button").first().click();
  const feedback = page.locator("#n3-question-feedback");
  await expect(feedback).toBeVisible();
  await expect(feedback).not.toContainText(/pourquoi cette réponse/i);
  await expect(feedback.locator(".n3-feedback-section")).toHaveCount(3);
});

test("N3 saved sessions resume the exact question order and preserve prior answers", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    const questions = [
      {
        id: "audit-n3-resume-q1",
        block: "1",
        blocks: ["1"],
        source: "new",
        prompt: "保存されたN3の一問目",
        promptTranslations: { fr: "Traduction N3 question 1" },
        ruleTranslations: { fr: "Règle N3 question 1" },
        contextTranslations: { fr: "Contexte N3 question 1" },
        choices: ["正解", "不正解"],
        answer: 0,
        explanation: ""
      },
      {
        id: "audit-n3-resume-q2",
        block: "2",
        blocks: ["2"],
        source: "new",
        prompt: "保存されたN3の二問目",
        promptTranslations: { fr: "Traduction N3 question 2" },
        ruleTranslations: { fr: "Règle N3 question 2" },
        contextTranslations: { fr: "Contexte N3 question 2" },
        choices: ["正解", "不正解"],
        answer: 0,
        explanation: ""
      }
    ];
    localStorage.setItem("shinkanzen-n3-study-v1", JSON.stringify({
      sessions: [{
        id: "audit-n3-resume-session",
        startedAt: "2026-12-06T00:00:00.000Z",
        updatedAt: "2026-12-06T00:01:00.000Z",
        completedAt: null,
        completed: false,
        blocks: ["1", "2"],
        score: 0,
        total: 2,
        errors: 1,
        questions,
        answers: { "0": 1 }
      }],
      attempts: {}
    }));
  });

  const resumed = await page.evaluate(() => window.N3Study.resumeSession("audit-n3-resume-session"));
  expect(resumed).toBe(true);
  await expect(page.locator("#screen-n3-quiz")).toHaveClass(/active/);
  await expect(page.locator("#n3-quiz-progress")).toHaveText("02 / 2");
  await expect(page.locator("#n3-question-prompt")).toHaveText("保存されたN3の二問目");

  await page.locator("#n3-question-choices button").first().click();
  const feedback = page.locator("#n3-question-feedback");
  await expect(feedback).toBeVisible();
  await expect(feedback.locator(".n3-feedback-section")).toHaveCount(3);
  await expect(feedback.locator(".n3-feedback-section").nth(0)).toContainText("Traduction N3 question 2");
  await expect(feedback.locator(".n3-feedback-section").nth(1)).toContainText("Règle N3 question 2");
  await expect(feedback.locator(".n3-feedback-section").nth(2)).toContainText("À réviser dans");

  const saved = await page.evaluate(() => {
    const record = JSON.parse(localStorage.getItem("shinkanzen-n3-study-v1") || "{}")
      .sessions.find(item => item.id === "audit-n3-resume-session");
    return {
      questionIds: record.questions.map(question => question.id),
      answers: record.answers,
      completed: record.completed
    };
  });
  expect(saved.questionIds).toEqual(["audit-n3-resume-q1", "audit-n3-resume-q2"]);
  expect(saved.answers).toEqual({ "0": 1, "1": 0 });
  expect(saved.completed).toBe(false);
});

test("N3 common history opens results, resumes the standalone session and deletes its source record", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    if (!window.setAppLanguage?.("en") || window.getAppLanguage() !== "en") throw new Error("Could not switch N3 history test to English");
  });
  const sessionId = "audit-n3-common-history-actions";
  await page.evaluate(sessionId => {
    const questions = [
      {
        id: "audit-n3-history-q1",
        block: "1",
        blocks: ["1"],
        source: "new",
        prompt: "履歴から再開するN3の一問目",
        promptTranslations: { fr: "Traduction N3 historique question 1", en: "N3 history question 1 translation" },
        ruleTranslations: { fr: "Règle N3 historique question 1", en: "N3 history question 1 rule" },
        contextTranslations: { fr: "Contexte N3 historique question 1", en: "N3 history question 1 context" },
        choices: ["正解", "不正解"],
        answer: 0,
        explanation: ""
      },
      {
        id: "audit-n3-history-q2",
        block: "2",
        blocks: ["2"],
        source: "new",
        prompt: "履歴から再開するN3の二問目",
        promptTranslations: { fr: "Traduction N3 historique question 2", en: "N3 history question 2 translation" },
        ruleTranslations: { fr: "Règle N3 historique question 2", en: "N3 history question 2 rule" },
        contextTranslations: { fr: "Contexte N3 historique question 2", en: "N3 history question 2 context" },
        choices: ["正解", "不正解"],
        answer: 0,
        explanation: ""
      }
    ];
    localStorage.setItem("shinkanzen-n3-study-v1", JSON.stringify({
      sessions: [{
        id: sessionId,
        startedAt: "2026-12-06T00:00:00.000Z",
        updatedAt: "2026-12-06T00:01:00.000Z",
        completedAt: null,
        completed: false,
        blocks: ["1", "2"],
        score: 0,
        total: 2,
        errors: 1,
        questions,
        answers: { "0": 1 }
      }],
      attempts: {}
    }));
  }, sessionId);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await expect.poll(() => page.evaluate(() => window.getAppLanguage())).toBe("en");
  await page.locator("#dashboard-sessions-btn").click();
  const detailsCard = page.locator('.saved-session:has([data-id="' + sessionId + '"])');
  await expect(detailsCard).toBeVisible();
  await detailsCard.locator("summary").click();
  await detailsCard.locator('[data-action="view-details"]').click();
  await expect(page.locator("#screen-result")).toHaveClass(/active/);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const resumeCard = page.locator('.saved-session:has([data-id="' + sessionId + '"])');
  await expect(resumeCard).toBeVisible();
  await resumeCard.locator("summary").click();
  await resumeCard.locator('[data-action="resume"]').click();
  await expect(page.locator("#screen-n3-quiz")).toHaveClass(/active/);
  await expect(page.locator("#n3-quiz-progress")).toHaveText("02 / 2");
  await expect(page.locator("#n3-question-prompt")).toHaveText("履歴から再開するN3の二問目");
  await page.locator("#n3-question-choices button").first().click();
  const feedback = page.locator("#n3-question-feedback");
  await expect(feedback).toBeVisible();
  await expect(feedback.locator(".n3-feedback-section").nth(0)).toContainText("N3 history question 2 translation");
  await expect(feedback.locator(".n3-feedback-section").nth(1)).toContainText("N3 history question 2 rule");
  const resumed = await page.evaluate(sessionId => {
    const history = JSON.parse(localStorage.getItem("shinkanzen-n3-study-v1") || "{}").sessions || [];
    const record = history.find(item => item.id === sessionId);
    return {
      questionIds: record?.questions?.map(question => question.id) || [],
      answers: record?.answers || {},
      completed: record?.completed
    };
  }, sessionId);
  expect(resumed.questionIds).toEqual(["audit-n3-history-q1", "audit-n3-history-q2"]);
  expect(resumed.answers).toEqual({ "0": 1, "1": 0 });
  expect(resumed.completed).toBe(false);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const deleteCard = page.locator('.saved-session:has([data-id="' + sessionId + '"])');
  await expect(deleteCard).toBeVisible();
  await deleteCard.locator("summary").click();
  page.once("dialog", dialog => dialog.accept());
  await deleteCard.locator('[data-action="delete"]').click();

  await expect.poll(() => page.evaluate(sessionId => {
    const common = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const dedicated = JSON.parse(localStorage.getItem("shinkanzen-n3-study-v1") || "{}").sessions || [];
    return {
      common: common.some(item => item.sessionId === sessionId),
      dedicated: dedicated.some(item => item.id === sessionId)
    };
  }, sessionId)).toEqual({ common: false, dedicated: false });
  await expect(page.locator('.saved-session:has([data-id="' + sessionId + '"])')).toHaveCount(0);
});

test("vocabulary selector renders its days and session controls", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-vocabulary").click();
  await expect(page.locator("#screen-vocabulary")).toHaveClass(/active/);
  await expect(page.locator("[data-vocab-day]").first()).toBeVisible();
  await expect(page.locator("#vocab-select-all")).toBeVisible();
  await page.locator("#vocab-select-all").click();
  await expect(page.locator("[data-vocab-day][aria-pressed='true']")).not.toHaveCount(0);
  await screenshot(page, "vocabulary-selection");
});

test("theme-by-theme categories, chapter selection and practice work", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-theme-betsu").click();
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await expect(page.locator("[data-theme-cat]")).toHaveCount(3);
  const infoButton = page.locator("[data-theme-info='grammar']");
  await expect(infoButton).toBeVisible();
  await infoButton.click();
  await expect(page.locator("#theme-info-grammar")).toBeVisible();
  await expect(infoButton).toHaveAttribute("aria-expanded", "true");
  await screenshot(page, "theme-categories");

  await page.locator("[data-theme-cat='grammar']").click();
  await expect(page.locator("#theme-category-grid")).toBeHidden();
  await expect(page.locator("#theme-chapter-panel")).toBeVisible();
  await page.locator("#theme-category-page-back").click();
  await expect(page.locator("#theme-category-grid")).toBeVisible();
  await expect(page.locator("#theme-chapter-panel")).toBeHidden();
  await page.locator("[data-theme-cat='grammar']").click();
  await expect(page.locator("#theme-chapter-panel")).toBeVisible();
  await page.locator("[data-theme-ch='all']").click();
  await expect(page.locator("#theme-selection-start")).toBeEnabled();
  await page.locator("#theme-selection-start").click();
  await expect(page.locator("#theme-practice-panel")).toBeVisible();
  await expect(page.locator("#theme-question-prompt")).not.toBeEmpty();
  await page.locator(".theme-option").first().click();
  await expect(page.locator("#theme-feedback .theme-sentence-translation")).not.toBeEmpty();
  await expect(page.locator("#theme-feedback .theme-sentence-translation")).not.toContainText("Traduction de la phrase indisponible dans cette langue.");
  await screenshot(page, "theme-practice");
});

test("kanji dataset covers every expected study range with complete entries", async ({ page }) => {
  await prepare(page);
  const audit = await page.evaluate(() => {
    const rows = window.KANJI_STUDY_DATA || [];
    const step1 = new Set(rows.filter(row => row.step === 1).map(row => row.number));
    const step2 = new Set(rows.filter(row => row.step === 2).map(row => row.number));
    const missing = rows.flatMap((row, index) => {
      const fields = ["step", "number", "kanji", "word", "reading", "example"];
      return fields.filter(field => row[field] === undefined || row[field] === null || String(row[field]).trim() === "")
        .map(field => ({ index, field, row }));
    });
    const invalidRanges = [];
    for (let n = 1; n <= 250; n++) if (!step2.has(n)) invalidRanges.push(n);
    for (let n = 1; n <= 11; n++) if (!step1.has(n)) invalidRanges.push("step1-" + n);
    return { total: rows.length, step1Count: step1.size, step2Count: step2.size, missing, invalidRanges };
  });
  expect(audit.step1Count, "Step 1 should contain all 11 kanji numbers").toBe(11);
  expect(audit.step2Count, "Step 2 should cover all 250 kanji numbers").toBe(250);
  expect(audit.missing, "Every kanji entry must include all required fields").toEqual([]);
  expect(audit.invalidRanges).toEqual([]);
});

test("kanji selection and the appropriate flashcard answer path work", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-kanji").click();
  await expect(page.locator("#screen-kanji-study")).toHaveClass(/active/);
  await expect(page.locator("[data-range]")).toHaveCount(32);
  await expect(page.locator("[data-range=\"0\"] strong")).toHaveText("ステップ1 : 1~6");
  await expect(page.locator("[data-range=\"1\"] strong")).toHaveText("ステップ1 : 7~11");
  await expect(page.locator("[data-range=\"2\"] strong")).toHaveText("ステップ2 : 1~8");
  await expect(page.locator("[data-range=\"31\"] strong")).toHaveText("ステップ2 : 243~250");
  await screenshot(page, "kanji-home");

  await page.locator("[data-range='0']").click();
  await expect(page.locator("#kanji-start-selected")).toBeEnabled();
  page.once("dialog", dialog => dialog.accept());
  await page.locator("#kanji-start-selected").click();
  await expect(page.locator("#kanji-quiz-view")).toBeVisible();
  await expect(page.locator("#kanji-card-kanji")).not.toBeEmpty();
  await expect(page.locator("#kanji-example [data-context-dictionary-term]")).toHaveCount(0);
  await screenshot(page, "kanji-flashcard");

  const readingInput = page.locator("#kanji-reading-input");
  if (await readingInput.isVisible().catch(() => false)) {
    const answer = await page.evaluate(() => {
      const kanji = document.querySelector("#kanji-card-kanji")?.textContent;
      const example = document.querySelector("#kanji-example")?.textContent;
      const row = (window.KANJI_STUDY_DATA || []).find(item => item.kanji === kanji && item.example === example);
      return row?.reading || "";
    });
    expect(answer, "A reading-mode flashcard must map back to its source entry").not.toBe("");
    await readingInput.fill(answer);
    await page.locator("#kanji-check-answer").click();
    await expect(page.locator("#kanji-feedback")).toBeVisible();
    const next = page.locator("#kanji-next");
    const rating = page.locator("#kanji-rating-area");
    await expect.poll(async () => (await next.isVisible()) || (await rating.isVisible())).toBe(true);
    if (await rating.isVisible()) await rating.locator("[data-rate='hard']").click();
    else await next.click();
  } else {
    const reveal = page.locator("#kanji-answer-area button");
    await expect(reveal).toBeVisible();
    await reveal.click();
    await expect(page.locator("#kanji-feedback")).toBeVisible();
    await expect(page.locator("#kanji-rating-area")).toBeVisible();
    await page.locator("#kanji-rating-area [data-rate='hard']").click();
  }
  await expect(page.locator("#kanji-card-kanji")).not.toBeEmpty();
});

test("kanji repeats are explicitly marked as review without increasing unique progress", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    const rows = window.KANJI_STUDY_DATA || [];
    const target = rows[0], progress = {};
    for (const row of rows) {
      if (row === target) continue;
      const mastered = { mistakes: 0, stage: "mastered", easyCount: 2 };
      const legacyKey = [row.step, row.number, row.word, row.example].join("|");
      if (row.id) progress[row.id] = mastered;
      if (row.__studyId) progress[row.__studyId] = mastered;
      progress[legacyKey] = mastered;
    }
    localStorage.setItem("kanji-study-progress-v1", JSON.stringify(progress));
  });
  await openTests(page);

  await page.locator("#dashboard-kanji").click();
  await page.locator("[data-range='0']").click();
  page.once("dialog", dialog => dialog.accept());
  await page.locator("#kanji-start-selected").click();
  await expect(page.locator("#kanji-progress-label")).toHaveText("1 / 1");
  const input = page.locator("#kanji-reading-input");
  if (await input.isVisible().catch(() => false)) {
    const answer = await page.evaluate(() => window.KANJI_STUDY_DATA?.[0]?.reading || "");
    await input.fill(answer);
    await page.locator("#kanji-check-answer").click();
    await expect(page.locator("#kanji-next")).toBeVisible();
    await page.locator("#kanji-next").click();
  } else {
    await page.locator("#kanji-answer-area button").click();
    await page.locator("#kanji-rating-area [data-rate='hard']").click();
  }
  await expect(page.locator("#kanji-queue-label")).toHaveText("Révision");
  await expect(page.locator("#kanji-progress-label")).toHaveText("1 / 1 · Révision");
});

test("kanji incorrect answers are saved to focused review", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-kanji").click();
  const target = await page.evaluate(() => {
    const rows = window.KANJI_STUDY_DATA || [];
    const chosen = rows.find(row => row.step === 1 && row.word === "危険" && row.example === "新宿には危険がいっぱいある。");
    if (!chosen) return null;
    const progress = {};
    for (const row of rows) {
      const legacyKey = [row.step, row.number, row.word, row.example].join("|");
      if (row !== chosen) {
        const mastered = { mistakes: 0, stage: "mastered", easyCount: 2 };
        // kanji-study.js prefers id/__studyId over the legacy key.
        // Seed every supported key so this test isolates exactly one active card.
        if (row.id) progress[row.id] = mastered;
        if (row.__studyId) progress[row.__studyId] = mastered;
        progress[legacyKey] = mastered;
      }
    }
    localStorage.setItem("kanji-study-progress-v1", JSON.stringify(progress));
    return { word: chosen.word, reading: chosen.reading, example: chosen.example };
  });
  expect(target).not.toBeNull();
  await page.locator("[data-range='0']").click();
  page.once("dialog", dialog => dialog.accept());
  await page.locator("#kanji-start-selected").click();
  await expect(page.locator("#kanji-reading-input")).toBeVisible();
  await page.locator("#kanji-reading-input").fill("まちがい");
  await page.locator("#kanji-check-answer").click();
  await expect(page.locator("#kanji-feedback")).toBeVisible();
  await expect(page.locator("#kanji-feedback .kanji-correct-answer")).toHaveText(target.word);
  await expect(page.locator("#kanji-feedback small")).toHaveText(target.reading);
  await expect(page.locator("#kanji-feedback")).not.toContainText(target.example);
  await expect(page.locator("#kanji-next")).toBeVisible();
  await expect(page.locator("#kanji-error-count")).toHaveText("1");
  const persisted = await page.evaluate(() => {
    const history = JSON.parse(localStorage.getItem("kanji-study-sessions-v1") || "[]");
    const record = history[0];
    return {
      id: record?.id,
      questionIds: record?.questions?.map(question => question.id) || [],
      answers: record?.answers || {},
      errorIndexes: record?.errors?.map(error => error.questionIndex) || []
    };
  });
  expect(persisted.id).toMatch(/^kanji-study-/);
  expect(persisted.questionIds).toHaveLength(1);
  expect(persisted.answers).toEqual({ "0": 1 });
  expect(persisted.errorIndexes).toEqual([0]);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const savedCard = page.locator('.saved-session:has([data-id="' + persisted.id + '"])');
  await expect(savedCard).toBeVisible();
  await savedCard.locator("summary").click();
  await savedCard.locator('[data-action="view-details"]').click();
  await expect(page.locator("#screen-result")).toHaveClass(/active/);

  const reloaded = await page.evaluate(id => {
    const history = JSON.parse(localStorage.getItem("kanji-study-sessions-v1") || "[]");
    const record = history.find(item => item.id === id);
    return record && {
      questionIds: record.questions.map(question => question.id),
      answers: record.answers,
      errors: record.errors.map(error => error.questionIndex)
    };
  }, persisted.id);
  expect(reloaded).toEqual({
    questionIds: persisted.questionIds,
    answers: persisted.answers,
    errors: persisted.errorIndexes
  });
  await screenshot(page, "kanji-wrong-answer-feedback");
});

test("homepage sections follow the requested order and keep main actions side by side", async ({ page }) => {
  await prepare(page);
  const order = await page.locator("#screen-dashboard > .player-summary-card, #screen-dashboard > .main-revisions-section, #screen-dashboard > .random-all-portal, #screen-dashboard > .collective-launch-panel, #screen-dashboard > .game-zone").evaluateAll(nodes => nodes.map(node => node.className));
  expect(order).toEqual(["player-summary-card", "revision-section main-revisions-section", "random-all-portal", "collective-launch-panel", "game-zone arcade-zone"]);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator("#screen-dashboard .main-revisions-actions")).toHaveCSS("grid-template-columns", /\S+\s+\S+/);
  await expect(page.locator("#dashboard-countdown-btn")).toHaveCount(0);
  await expect(page.locator("#dashboard-question-lists-btn")).toHaveCount(0);
});

test("secondary pages render and settings can change locale", async ({ page }) => {
  await prepare(page);
  await expect(page.locator("#dashboard-profile-btn")).toHaveCount(0);
  const routes = [
    ["#dashboard-progress-btn", "#screen-progress", "progress"],
    ["#dashboard-sessions-btn", "#screen-sessions", "sessions"],
    ["#dashboard-courses-btn", "#screen-courses", "courses"],
    ["#dashboard-tests-btn", "#screen-tests", "tests"],
    ["#dashboard-mistakes-btn", "#screen-mistakes", "mistakes"],
    ["#dashboard-collective-btn", "#screen-collective", "collective"],
    ["#admin-open", "#screen-admin", "admin"]
  ];

  for (const [button, screen, name] of routes) {
    await page.locator(button).click();
    await expect(page.locator(screen)).toHaveClass(/active/);
    await screenshot(page, name);
    await assertNoHorizontalOverflow(page, name);
    await page.locator("#global-home-btn").click();
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
  }

  await page.locator("#settings-open").click();
  await expect(page.locator("#screen-settings")).toHaveClass(/active/);
  await page.locator("#settings-language-select").selectOption("zh-TW");
  await expect(page.locator("html")).toHaveAttribute("lang", /zh/);
  await expect(page.locator('[data-settings-description="language"]')).toHaveText("選擇解說語言。");
  await expect(page.locator('[data-settings-description="profile"]')).toHaveText("個人化你的個人資料。");
  await expect(page.locator('[data-settings-description="appearance"]')).toHaveText("自訂學習空間的外觀。");
  await expect(page.locator("#pwa-install-btn")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(page.locator("#pwa-install-btn .pwa-install-label")).toBeHidden();
  await expect(page.locator(".brand-mark")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  const manifest = await page.evaluate(async () => {
    const response = await fetch("./manifest.webmanifest");
    return response.json();
  });
  expect(manifest.icons).toContainEqual(expect.objectContaining({
    src: "./assets/Logo%20kimatsu.png?v=20261223-kimatsu-app-icon2",
    sizes: "1024x1024",
    type: "image/png",
    purpose: "any"
  }));
  await screenshot(page, "settings-taiwanese-chinese");
});

test("kanji mastery requires two Easy ratings and persists after the session", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-kanji").click();
  const target = await page.evaluate(() => {
    const rows = window.KANJI_STUDY_DATA || [];
    const chosen = rows.find(row => row.step === 1 && row.word === "危険" && row.example === "新宿には危険がいっぱいある。");
    if (!chosen) return null;
    const progress = {};
    for (const row of rows) {
      const legacyKey = [row.step, row.number, row.word, row.example].join("|");
      if (row !== chosen) {
        const mastered = { mistakes: 0, stage: "mastered", easyCount: 2 };
        // kanji-study.js prefers id/__studyId over the legacy key.
        // Seed every supported key so this test isolates exactly one active card.
        if (row.id) progress[row.id] = mastered;
        if (row.__studyId) progress[row.__studyId] = mastered;
        progress[legacyKey] = mastered;
      }
    }
    localStorage.setItem("kanji-study-progress-v1", JSON.stringify(progress));
    return {
      reading: chosen.reading,
      word: chosen.word,
      expectedMasteredBefore: rows.length - 1
    };
  });
  expect(target).not.toBeNull();
  await page.locator("[data-range='0']").click();
  page.once("dialog", dialog => dialog.accept());
  await page.locator("#kanji-start-selected").click();

  await page.locator("#kanji-reading-input").fill(target.reading);
  await page.locator("#kanji-check-answer").click();
  await expect(page.locator("#kanji-next")).toBeVisible();
  const afterFirstEasy = await page.evaluate(() => {
    const progress = JSON.parse(localStorage.getItem("kanji-study-progress-v1") || "{}");
    return Object.values(progress).find(item => item.stage === "easy1" && item.easyCount === 1);
  });
  expect(afterFirstEasy, "One Easy answer must not mark the word as mastered").toBeTruthy();

  await page.locator("#kanji-next").click();
  await expect(page.locator("#kanji-reading-input")).toBeVisible();
  await page.locator("#kanji-reading-input").fill(target.reading);
  await page.locator("#kanji-check-answer").click();
  await expect(page.locator("#kanji-rating-area")).toBeVisible();
  await page.locator("#kanji-rating-area [data-rate='easy']").click();
  await expect(page.locator(".kanji-session-done")).toBeVisible();
  await page.locator("#kanji-finish-home").click();
  await expect(page.locator("#kanji-mastered-count")).toHaveText(String(target.expectedMasteredBefore + 1));
  await screenshot(page, "kanji-mastered-after-two-easy-ratings");
});

test("mobile navigation and quiz controls remain reachable", async ({ page }) => {
  await prepare(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await assertNoHorizontalOverflow(page, "mobile-dashboard");
  await openTests(page);

  await page.locator("#dashboard-start").click();
  for (const block of await page.locator("[data-n2-block]").all()) await block.click();
  await page.locator("#n2-start-test").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await assertNoHorizontalOverflow(page, "mobile-n2-quiz");

  await page.locator("#options .option-btn").first().click();
  const next = page.locator("#next-btn");
  await expect(next).toBeVisible();
  const box = await next.boundingBox();
  expect(box, "Next question button should have a measurable position").not.toBeNull();
  expect(box.y + box.height, "Next question button should fit inside the initial mobile viewport").toBeLessThanOrEqual(844);
  await screenshot(page, "mobile-n2-quiz");
});

test("contextual dictionary protects vocabulary targets, answer options and Kanji", async ({ page }) => {
  await prepare(page);
  const audit = await page.evaluate(() => {
    const dictionary = window.contextualDictionary;
    const phrase = "仕事の負担を減らす。";
    const ordinary = dictionary.render(phrase);
    const protectedChoice = dictionary.render(phrase, { excludeTerms: ["負担"] });
    const protectedAnswer = dictionary.render(phrase, { excludeTerms: ["仕事の負担を減らす"] });
    const vocabulary = dictionary.render(phrase, { disabled: true });
    const kanji = dictionary.render(phrase, { disabled: true });
    return {
      size: dictionary.size,
      ordinaryHasTerm: ordinary.includes('data-context-dictionary-term="負担"'),
      choiceProtected: !protectedChoice.includes("data-context-dictionary-term"),
      answerProtected: !protectedAnswer.includes("data-context-dictionary-term"),
      vocabularyDisabled: !vocabulary.includes("data-context-dictionary-term"),
      kanjiDisabled: !kanji.includes("data-context-dictionary-term")
    };
  });
  expect(audit.size).toBe(76);
  expect(audit.ordinaryHasTerm).toBe(true);
  expect(audit.choiceProtected).toBe(true);
  expect(audit.answerProtected).toBe(true);
  expect(audit.vocabularyDisabled).toBe(true);
  expect(audit.kanjiDisabled).toBe(true);
});


test("contextual dictionary entries have reviewed readings and clean French/English definitions", async ({ page }) => {
  await prepare(page);
  const audit = await page.evaluate(() => {
    const data = window.CONTEXTUAL_DICTIONARY_DATA;
    const entries = data?.entries || [];
    const languages = data?.languages || [];
    return {
      count: entries.length,
      allReadingsPresent: entries.every(entry => typeof entry.reading === "string" && entry.reading.length > 0),
      allContextsPresent: entries.every(entry => typeof entry.source_context === "string" && entry.source_context.length > 0),
      allDefinitionsPresent: entries.every(entry => languages.every(lang => typeof entry.definitions?.[lang] === "string" && entry.definitions[lang].trim().length > 0)),
      noKoreanInVietnameseSubmission: entries.find(entry => entry.term === "提出")?.definitions?.vi?.includes("제출") === false,
      noKoreanInEnglishPersonInCharge: entries.find(entry => entry.term === "担当者")?.definitions?.en?.includes("담당자") === false,
      frenchSolutionHasVerb: entries.find(entry => entry.term === "解決")?.definitions?.fr?.startsWith("résoudre") === true,
      englishSolutionHasVerb: entries.find(entry => entry.term === "解決")?.definitions?.en?.startsWith("to solve") === true,
      reviewMetadataPresent: data?.editorial_review?.japanese_readings?.count === 48 && data?.editorial_review?.french?.count === 48 && data?.editorial_review?.english?.count === 48
    };
  });
  expect(audit.count).toBe(76);
  expect(audit.allReadingsPresent).toBe(true);
  expect(audit.allContextsPresent).toBe(true);
  expect(audit.allDefinitionsPresent).toBe(true);
  expect(audit.noKoreanInVietnameseSubmission).toBe(true);
  expect(audit.noKoreanInEnglishPersonInCharge).toBe(true);
  expect(audit.frenchSolutionHasVerb).toBe(true);
  expect(audit.englishSolutionHasVerb).toBe(true);
  expect(audit.reviewMetadataPresent).toBe(true);
});


test("contextual dictionary dialog stays readable in all 11 locales on desktop and mobile", async ({ page }) => {
  await prepare(page);
  await page.locator("#settings-open").click();
  const languages = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];
  for (const language of languages) {
    await page.locator("#settings-language-select").selectOption(language);
    await page.evaluate(() => window.contextualDictionary.open("窓口"));
    const dialog = page.locator(".context-dictionary-dialog");
    await expect(dialog).toBeVisible();
    const expected = await page.evaluate(lang => window.CONTEXTUAL_DICTIONARY_DATA.entries.find(entry => entry.term === "窓口").definitions[lang], language);
    await expect(dialog.locator(".context-dictionary-definition p")).toHaveText(expected);
    await expect(dialog.locator(".context-dictionary-definition p")).not.toBeEmpty();
    await page.locator(".context-dictionary-close").click();
    await expect(dialog).toBeHidden();
  }
  await page.locator("#settings-language-select").selectOption("fr");
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.evaluate(() => window.contextualDictionary.open("窓口"));
  await expect(page.locator(".context-dictionary-dialog")).toBeVisible();
  await assertNoHorizontalOverflow(page, "dictionary-dialog-desktop");
  await screenshot(page, "context-dictionary-desktop");
  await page.locator(".context-dictionary-close").click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.contextualDictionary.open("窓口"));
  await expect(page.locator(".context-dictionary-dialog")).toBeVisible();
  await assertNoHorizontalOverflow(page, "dictionary-dialog-mobile");
  const dialogBox = await page.locator(".context-dictionary-dialog").boundingBox();
  expect(dialogBox).not.toBeNull();
  expect(dialogBox.x).toBeGreaterThanOrEqual(0);
  expect(dialogBox.x + dialogBox.width).toBeLessThanOrEqual(390);
  await screenshot(page, "context-dictionary-mobile");
});

test("contextual dictionary detects every occurrence without a three-link cap and prefers longest overlaps", async ({ page }) => {
  await prepare(page);
  const result = await page.evaluate(() => {
    const dictionary = window.contextualDictionary;
    const repeated = dictionary.render("負担と負担、負担、負担。");
    const entries = [...(window.CONTEXTUAL_DICTIONARY_DATA?.entries || [])].sort((a,b) => b.term.length-a.term.length);
    let overlap = null;
    for (const longer of entries) {
      const shorter = entries.find(item => item.term !== longer.term && longer.term.includes(item.term));
      if (shorter) { overlap = {longer:longer.term,shorter:shorter.term}; break; }
    }
    const overlapHtml = overlap ? dictionary.render(overlap.longer) : "";
    const escaped = dictionary.render('<script>負担</script>');
    return {
      repeatedCount: (repeated.match(/data-context-dictionary-term=/g) || []).length,
      overlap,
      longestChosen: overlap ? overlapHtml.includes('data-context-dictionary-term="' + overlap.longer + '"') && !overlapHtml.includes('data-context-dictionary-term="' + overlap.shorter + '"') : true,
      escaped: escaped.includes("&lt;script&gt;") && !escaped.includes("<script>")
    };
  });
  expect(result.repeatedCount).toBe(4);
  expect(result.longestChosen).toBe(true);
  expect(result.escaped).toBe(true);
});

test("contextual dictionary dialog restores focus and updates when the selected language changes", async ({ page }) => {
  await prepare(page);
  await page.locator("#settings-open").click();
  await page.locator("#settings-language-select").selectOption("fr");
  await page.evaluate(() => {
    const trigger = document.createElement("button");
    trigger.id = "dictionary-focus-trigger";
    trigger.textContent = "負担";
    trigger.dataset.contextDictionaryTerm = "負担";
    document.body.appendChild(trigger);
    trigger.focus();
    trigger.click();
  });
  const dialog = page.locator(".context-dictionary-dialog");
  await expect(dialog).toBeVisible();
  await expect(page.locator(".context-dictionary-close")).toBeFocused();
  await page.locator("#settings-language-select").selectOption("en");
  const expected = await page.evaluate(() => window.CONTEXTUAL_DICTIONARY_DATA.entries.find(entry => entry.term === "負担").definitions.en);
  await expect(dialog.locator(".context-dictionary-definition p")).toHaveText(expected);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.locator("#dictionary-focus-trigger")).toBeFocused();
});

test("all contextual dictionary terms are present in their Japanese source contexts", async ({ page }) => {
  await prepare(page);
  const audit = await page.evaluate(() => {
    const entries = window.CONTEXTUAL_DICTIONARY_DATA?.entries || [];
    return {
      count: entries.length,
      missingTerms: entries.filter(entry => !entry.source_context || !entry.source_context.includes(entry.term)).map(entry => entry.term),
      missingReadings: entries.filter(entry => !entry.reading).map(entry => entry.term)
    };
  });
  expect(audit.count).toBe(76);
  expect(audit.missingTerms).toEqual([]);
  expect(audit.missingReadings).toEqual([]);
});


test("contextual dictionary visual fit is verified for every locale on desktop and mobile", async ({ page }) => {
  await prepare(page);
  await page.locator("#settings-open").click();
  const languages = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 768 });
    for (const language of languages) {
      await page.locator("#settings-language-select").selectOption(language);
      await page.evaluate(() => window.contextualDictionary.open("窓口"));
      const dialog = page.locator(".context-dictionary-dialog");
      await expect(dialog).toBeVisible();
      const dialogBox = await dialog.boundingBox();
      const definitionBox = await dialog.locator(".context-dictionary-definition").boundingBox();
      expect(dialogBox, language + " dialog bounds").not.toBeNull();
      expect(definitionBox, language + " definition bounds").not.toBeNull();
      expect(dialogBox.x).toBeGreaterThanOrEqual(0);
      expect(dialogBox.x + dialogBox.width).toBeLessThanOrEqual(width);
      expect(definitionBox.width).toBeGreaterThan(0);
      expect(definitionBox.height).toBeGreaterThan(0);
      await assertNoHorizontalOverflow(page, "dictionary-" + language + "-" + width);
      await screenshot(page, "dictionary-" + language + "-" + width);
      await page.locator(".context-dictionary-close").click();
      await expect(dialog).toBeHidden();
    }
  }
});


test("player nickname and avatar survive settings changes and a full reload", async ({ page }) => {
  await prepare(page);
  const before = await page.evaluate(() => JSON.parse(localStorage.getItem("n2-player-profile-v1") || "{}"));
  await page.locator("#settings-open").click();
  await page.locator("#settings-name-input").fill("PWA Player Persist");
  await page.locator("#settings-save-profile").click();
  await expect(page.locator("#dashboard-greeting")).toContainText("PWA Player Persist");
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("n2-player-profile-v1") || "{}"));
  expect(saved.name).toBe("PWA Player Persist");
  expect(saved.avatarId).toBe(before.avatarId);
  expect(saved.setupComplete).toBe(true);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await expect(page.locator("#dashboard-greeting")).toContainText("PWA Player Persist");
  await page.locator("#dashboard-avatar").click();
  await expect(page.locator("#screen-profile")).toHaveClass(/active/);
  await expect(page.locator("#profile-name")).toHaveText("PWA Player Persist");
  const profileAvatar = page.locator("#profile-avatar .new-gen-avatar-art");
  await expect(profileAvatar).toBeVisible();
  await expect(profileAvatar).toHaveAttribute("data-new-gen-avatar-id", String(before.avatarId));
  await expect(profileAvatar.locator("canvas")).toHaveAttribute("data-new-gen-avatar-ready", "true");
});

test("automatic update manager is loaded and checks the published page without cache", async ({ page }) => {
  const updateChecks = [];
  page.on("request", request => {
    if (request.url().includes("_update_probe=")) updateChecks.push(request);
  });
  await prepare(page);
  await expect.poll(() => updateChecks.length).toBeGreaterThan(0);
  const audit = await page.evaluate(() => ({
    scriptLoaded: [...document.scripts].some(script => script.src.includes("update-manager.js")),
    serviceWorkerCache: null,
    updateNoticeInitiallyHidden: !document.querySelector("#app-update-notice")
  }));
  expect(audit.scriptLoaded).toBe(true);
  expect(audit.updateNoticeInitiallyHidden).toBe(true);
  expect(updateChecks[0].url()).toContain("index.html?_update_probe=");
  expect(updateChecks[0].headers()["cache-control"]).toContain("no-cache");
});


test("manual site update button checks the published version and reports its status", async ({ page }) => {
  await prepare(page);
  await page.locator("#settings-open").click();
  await expect(page.locator("#screen-settings")).toHaveClass(/active/);
  const updateButton = page.locator("#settings-update-btn");
  const status = page.locator("#settings-update-status");
  await expect(updateButton).toBeVisible();
  await expect(status).toHaveAttribute("aria-live", "polite");
  const updateManagerLoaded = await page.evaluate(() =>
    [...document.scripts].some(script => script.src.includes("update-manager.js"))
  );
  expect(updateManagerLoaded).toBe(true);

  await updateButton.click();
  await expect(status).toContainText("Le site est à jour.", { timeout: 15_000 });
});


test("home-screen shortcut notice is localized, dismissible and explains saved progress", async ({ page }) => {
  // This audit switches locale and opens/closes the notice in all 11 supported languages.
  // Give the full interaction sequence enough time on the slower two-worker CI runner.
  test.setTimeout(90_000);
  await prepare(page);
  const notice = page.locator("#pwa-install-notice");
  await expect(notice).toBeVisible();
  const languages = ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
  for (const language of languages) {
    await page.locator("#settings-open").click();
    await page.locator("#settings-language-select").selectOption(language);
    await page.locator("#global-home-btn").click();
    await expect(notice.locator("#pwa-notice-title")).not.toBeEmpty();
    await notice.locator("#pwa-notice-open").click();
    const dialog = page.locator("#pwa-notice-modal");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("#pwa-notice-modal-title")).not.toBeEmpty();
    await expect(dialog.locator("#pwa-notice-guide")).not.toBeEmpty();
    await expect(dialog.locator("#pwa-notice-saved")).not.toBeEmpty();
    await dialog.locator("#pwa-notice-close").click();
  }
  await page.locator("#pwa-notice-dismiss").click();
  await expect(notice).toBeHidden();
});


test("collective outbox preserves answers offline and flushes them after reload and reconnection", async ({ page }) => {
  await page.route("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2", route => route.abort());
  await page.addInitScript(() => {
    // This test uses a fully mocked local Supabase client to test the outbox only.
    // Disable WebDriver detection here; every other Playwright test stays excluded.
    Object.defineProperty(navigator, "webdriver", { configurable: true, get: () => false });
    let online = false;
    Object.defineProperty(navigator, "onLine", { configurable: true, get: () => online });
    window.__setAuditOnline = value => { online = !!value; };
    window.__collectiveRpcCalls = [];
    window.__rpcFailNext = false;
    window.supabase = {
      createClient() {
        return {
          auth: {
            getSession: async () => ({ data: { session: { access_token: "audit-session" } }, error: null }),
            signInAnonymously: async () => ({ data: { session: { access_token: "audit-session" } }, error: null })
          },
          rpc: async (name, args) => {
            window.__collectiveRpcCalls.push({ name, args });
            if (window.__rpcFailNext) { window.__rpcFailNext = false; return { data: null, error: { message: "temporary audit failure" } }; }
            return { data: true, error: null };
          }
        };
      }
    };
  });
  await prepare(page);

  const queued = await page.evaluate(async () => {
    await window.collectiveSync.recordAnswer(
      { id: "audit-question-1", answer: 2, _sourceSubject: "grammar" },
      2,
      { sessionId: "audit-session-1", subjectId: "grammar-n2", courseId: "2" }
    );
    return {
      count: window.collectiveSync.pendingCount(),
      stored: JSON.parse(localStorage.getItem("shinkanzen-collective-outbox-v1") || "[]").length
    };
  });
  expect(queued).toEqual({ count: 1, stored: 1 });

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  const persisted = await page.evaluate(() => ({
    count: window.collectiveSync.pendingCount(),
    stored: JSON.parse(localStorage.getItem("shinkanzen-collective-outbox-v1") || "[]").length
  }));
  expect(persisted).toEqual({ count: 1, stored: 1 });

  await page.evaluate(() => window.__setAuditOnline(true));
  await page.evaluate(() => window.collectiveSync.flush());
  await expect.poll(() => page.evaluate(() => window.__collectiveRpcCalls.filter(call => call.name === "record_group_answer_scoped").length)).toBe(1);
  await expect.poll(() => page.evaluate(() => window.collectiveSync.pendingCount())).toBe(0);
  const sent = await page.evaluate(() => window.__collectiveRpcCalls.find(call => call.name === "record_group_answer_scoped"));
  expect(sent.name).toBe("record_group_answer_scoped");
  expect(sent.args.p_session_id).toBe("audit-session-1");
  expect(sent.args.p_is_correct).toBe(true);
  expect(sent.args.p_course_id).toBe("2");

  await page.evaluate(async () => {
    window.__setAuditOnline(false);
    await window.collectiveSync.recordSession(
      { sessionId: "audit-session-1", subjectId: "grammar-n2", courseId: "2" },
      { answered: 10, score: 8 }
    );
  });
  await expect.poll(() => page.evaluate(() => window.collectiveSync.pendingCount())).toBe(1);
  await page.evaluate(() => { window.__setAuditOnline(true); window.__rpcFailNext = true; });
  await page.evaluate(() => window.collectiveSync.flush());
  await expect.poll(() => page.evaluate(() => window.__collectiveRpcCalls.filter(call => call.name === "record_group_session_scoped").length)).toBe(1);
  await expect.poll(() => page.evaluate(() => window.collectiveSync.pendingCount())).toBe(1);
  await page.evaluate(() => window.collectiveSync.flush());
  await expect.poll(() => page.evaluate(() => window.__collectiveRpcCalls.filter(call => call.name === "record_group_session_scoped").length)).toBe(2);
  await expect.poll(() => page.evaluate(() => window.collectiveSync.pendingCount())).toBe(0);
  const session = await page.evaluate(() => window.__collectiveRpcCalls.filter(call => call.name === "record_group_session_scoped")[1]);
  expect(session.name).toBe("record_group_session_scoped");
  expect(session.args.p_total_questions).toBe(10);
  expect(session.args.p_correct_answers).toBe(8);
  expect(session.args.p_course_id).toBe("2");
});

test("personal progress and mistake notebook aggregate saved answers exactly once", async ({ page }) => {
  await prepare(page);
  const seeded = await page.evaluate(() => {
    const questions = window.GRAMMAR_QUIZ_DATA.questions;
    const first = questions[0];
    const second = questions[1];
    const wrong = second.answer === 0 ? 1 : 0;
    const session = {
      sessionId: "audit-personal-progress-session",
      subjectId: "grammar-n2",
      subjectLabel: "文法 N2",
      createdAt: "2026-12-03T03:00:00.000Z",
      updatedAt: "2026-12-03T03:05:00.000Z",
      completed: true,
      mode: "classic",
      modeLabel: "Classique",
      experienceMode: "classic",
      order: [0, 1],
      answers: { "0": first.answer, "1": wrong },
      fifties: 0,
      usedFifty: {}
    };
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify([session]));
    return {
      expectedCorrect: 1,
      expectedWrong: 1,
      expectedTotal: 2,
      expectedConcept: second.grammarName || second.grammar || second.term || second.id
    };
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });

  await page.locator("#dashboard-progress-btn").click();
  await expect(page.locator("#screen-progress")).toHaveClass(/active/);
  const progressText = await page.locator("#progress-overview").innerText();
  expect(progressText).toContain("50%");
  expect(progressText).toContain("2");
  expect(progressText).toContain("1");

  await page.evaluate(() => document.getElementById("dashboard-mistakes-btn").click());
  await expect(page.locator("#screen-mistakes")).toHaveClass(/active/);
  const mistakes = await page.evaluate(() => window.getMistakeNotebookData());
  expect(mistakes).toHaveLength(1);
  expect(mistakes[0].count).toBe(seeded.expectedWrong);
  expect(mistakes[0].id).toBe(String(seeded.expectedConcept));
  expect(mistakes[0].sessions).toBe(1);
  await expect(page.locator("#mistake-notebook-error-count")).toHaveText("1");

});

test("personal mistake notebook retains errors beyond the former 40-session cap", async ({ page }) => {
  await prepare(page);
  const expected = await page.evaluate(() => {
    const question = window.GRAMMAR_QUIZ_DATA.questions[0];
    const wrong = question.answer === 0 ? 1 : 0;
    const sessions = Array.from({ length: 45 }, (_, index) => ({
      sessionId: "audit-history-retention-" + index,
      subjectId: "grammar-n2",
      subjectLabel: "文法 N2",
      createdAt: new Date(Date.UTC(2026, 10, 1, 0, index)).toISOString(),
      updatedAt: new Date(Date.UTC(2026, 10, 1, 0, index)).toISOString(),
      completed: true,
      mode: "classic",
      experienceMode: "classic",
      order: [0],
      answers: { "0": wrong },
      fifties: 0,
      usedFifty: {}
    }));
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify(sessions));
    return {
      concept: String(question.grammarName || question.grammar || question.term || question.id),
      count: sessions.length
    };
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  const mistakes = await page.evaluate(() => window.getMistakeNotebookData());
  const item = mistakes.find(row => row.id === expected.concept && row.sourceLabel === "N2");
  expect(item, "the first retained session's mistake must remain in the notebook").toBeTruthy();
  expect(item.count).toBe(expected.count);
  expect(item.sessions).toBe(expected.count);
});


test("collective and admin dashboards display controlled aggregate figures consistently", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    window.collectiveSync = {
      ready: Promise.resolve(true),
      getOverview: async () => ({ participants: 3, total_answers: 20, correct_answers: 15, my_answers: 6, completed_sessions: 7 }),
      getWeakPoints: async () => [{ question_key: "audit:grammar:1", wrong_answers: 5, attempts: 8, error_rate: 62.5 }],
      getSubjectStats: async () => [
        { subject_id: "grammar-n2", total_answers: 10, attempts: 10, correct_answers: 8, error_rate: 20, participants: 3, completed_sessions: 3 },
        { subject_id: "n3-grammar", total_answers: 10, correct_answers: 7, completed_sessions: 4 }
      ],
      getDailyStats: async () => [{ day: "2026-12-03", answers: 20 }],
      getRecentActivity: async () => [{ created_at: "2026-12-03T05:00:00.000Z", subject_id: "grammar-n2", question_key: "audit-question", is_correct: false }],
      getPlayerStats: async () => [{ nickname: "Audit Demo", total_answers: 5, correct_answers: 4, incorrect_answers: 1, completed_sessions: 2, last_activity: "2026-12-03T05:00:00.000Z" }],
      getQuestionReports: async () => [{
        created_at: "2026-12-03T05:00:00.000Z", issue_details: "Audit report detail", subject_id: "grammar-n2",
        question_prompt: "Audit prompt", question_choices: ["Option A", "Option B"], correct_answer: "Option A",
        selected_answer: "Option B", translation: "Audit translation", language: "fr", question_number: 3,
        question_key: "audit-question", session_id: "audit-session", browser_info: "Audit Browser"
      }]
    };
  });
  await page.locator("#dashboard-collective-btn").click();
  await expect(page.locator("#collective-stats")).not.toBeHidden();
  await expect(page.locator("#collective-participants")).toHaveText("3");
  await expect(page.locator("#collective-answers")).toHaveText("20");
  await expect(page.locator("#collective-accuracy")).toHaveText("75 %");
  await expect(page.locator("#collective-sessions")).toHaveText("7");
  await page.locator("#screen-collective details").nth(0).locator("summary").click();
  const subjects = await page.locator("#collective-subject-stats").innerText();
  expect(subjects).toContain("文法N2");
  expect(subjects).toContain("80 %");
  expect(subjects).toContain("8 / 10");
  expect(subjects).toContain("3 sessions");
  await page.locator("#screen-collective details").nth(2).locator("summary").click();
  const weak = await page.locator("#collective-weak-points").innerText();
  expect(weak).toContain("5 erreurs / 8 tentatives");
  expect(weak).toContain("62,5 %");

  await page.locator("#collective-back").click();
  await page.locator("#admin-open").click();
  await page.locator("#admin-password").fill("0705");
  await page.locator("#admin-login-form button[type=submit]").click();
  await expect(page.locator("#admin-dashboard")).not.toHaveClass(/hidden/);

  await page.locator('[data-admin-open="overview"]').click();
  for (const value of ["3", "20", "75 %", "7"]) await expect(page.locator("#admin-kpis")).toContainText(value);
  await page.locator("#admin-section-overview [data-admin-back]").click();

  await page.locator('[data-admin-open="learning"]').click();
  const learningPanels = page.locator("#admin-section-learning details");
  await learningPanels.nth(0).locator("summary").click();
  await learningPanels.nth(1).locator("summary").click();
  await learningPanels.nth(2).locator("summary").click();
  await expect(page.locator("#admin-subject-stats")).toContainText("文法N2");
  await expect(page.locator("#admin-subject-stats")).toContainText("10 réponses");
  await expect(page.locator("#admin-subject-stats")).toContainText("3 participants");
  await expect(page.locator("#admin-subject-stats")).toContainText("20.0 % Erreurs");
  await expect(page.locator("#admin-weak-questions")).toContainText("5 Erreurs");
  await expect(page.locator("#admin-weak-questions")).toContainText("8 tentatives");
  await expect(page.locator("#admin-weak-questions")).toContainText("62.5 %");
  await expect(page.locator("#admin-daily-chart")).toContainText("20");
  await page.locator("#admin-section-learning [data-admin-back]").click();

  await page.locator('[data-admin-open="users"]').click();
  const userPanels = page.locator("#admin-section-users details");
  await userPanels.nth(0).locator("summary").click();
  await userPanels.nth(1).locator("summary").click();
  await userPanels.nth(2).locator("summary").click();
  await expect(page.locator("#admin-usernames")).toContainText("Audit Demo");
  for (const value of ["5", "4", "2"]) await expect(page.locator("#admin-usernames")).toContainText(value);
  await expect(page.locator("#admin-recent-activity")).toContainText("Incorrecte");
  await page.locator("#admin-section-users [data-admin-back]").click();

  await page.locator('[data-admin-open="reports"]').click();
  await page.locator("#admin-section-reports > details > summary").click();
  await page.locator("#admin-question-reports details summary").first().click();
  await expect(page.locator("#admin-question-reports")).toContainText("Audit report detail");
  await expect(page.locator("#admin-question-reports")).toContainText("Audit prompt");
  await expect(page.locator("#admin-question-reports")).toContainText("Option A");
  await expect(page.locator("#admin-question-reports")).toContainText("Option B");
});
test("admin subpages provide return navigation and a searchable complete changelog", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    const rows = async () => [];
    window.collectiveSync = {
      getOverview: async () => ({}), getWeakPoints: rows, getSubjectStats: rows,
      getDailyStats: rows, getRecentActivity: rows, getPlayerStats: rows, getQuestionReports: rows
    };
  });
  await page.locator("#admin-open").click();
  await page.locator("#admin-password").fill("0705");
  await page.locator("#admin-login-form button[type=submit]").click();
  await expect(page.locator("#admin-home-view")).toBeVisible();

  await page.locator('[data-admin-open="changelog"]').click();
  await expect(page.locator("#admin-section-changelog")).toBeVisible();
  await expect(page.locator("#admin-changelog-count")).toHaveText("22 / 22 notes de version");
  await expect(page.locator("#admin-changelog-list .admin-changelog-entry")).toHaveCount(22);
  await expect(page.locator("#admin-changelog-list")).toContainText("Bienvenue dans ton espace de révision");
  await expect(page.locator('#admin-changelog-list a[href*="/pull/"]')).toHaveCount(0);
  await expect(page.locator("#admin-changelog-list")).not.toContainText("workflow");
  await page.locator("#admin-changelog-search").fill("plus de 600 questions");
  await expect(page.locator("#admin-changelog-list")).toContainText("plus de 600 questions");
  await expect(page.locator("#admin-changelog-list .admin-changelog-entry")).toHaveCount(1);
  await page.locator("#admin-section-changelog [data-admin-back]").click();
  await expect(page.locator("#admin-home-view")).toBeVisible();

  await page.locator('[data-admin-open="lab"]').click();
  await expect(page.locator("#admin-main-view")).toHaveClass(/hidden/);
  await expect(page.locator("#admin-lab-view")).toBeVisible();
  await page.locator("#admin-lab-back").click();
  await expect(page.locator("#admin-main-view")).toBeVisible();
  await page.locator("#admin-back").click();
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
});

test("admin login rejects an incorrect code, refreshes on demand and locks cleanly", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    window.__adminRefreshCalls = 0;
    const rows = async () => [];
    window.collectiveSync = {
      getOverview: async () => { window.__adminRefreshCalls += 1; return { participants: 2, total_answers: 4, correct_answers: 3, completed_sessions: 1 }; },
      getWeakPoints: rows,
      getSubjectStats: rows,
      getDailyStats: rows,
      getRecentActivity: rows,
      getPlayerStats: rows,
      getQuestionReports: rows
    };
  });

  await page.locator("#admin-open").click();
  await expect(page.locator("#screen-admin")).toHaveClass(/active/);
  await page.locator("#admin-password").fill("0000");
  await page.locator("#admin-login-form button[type=submit]").click();
  await expect(page.locator("#admin-login-error")).toHaveText("Mot de passe incorrect.");
  await expect(page.locator("#admin-dashboard")).toHaveClass(/hidden/);
  expect(await page.evaluate(() => window.__adminRefreshCalls)).toBe(0);

  await page.locator("#admin-password").fill("0705");
  await page.locator("#admin-login-form button[type=submit]").click();
  await expect(page.locator("#admin-dashboard")).not.toHaveClass(/hidden/);
  await expect(page.locator("#admin-last-updated")).toContainText("Mis à jour");
  expect(await page.evaluate(() => window.__adminRefreshCalls)).toBe(1);

  await page.locator("#admin-refresh").click();
  await expect.poll(() => page.evaluate(() => window.__adminRefreshCalls)).toBe(2);
  await page.locator("#admin-lock").click();
  await expect(page.locator("#admin-dashboard")).toHaveClass(/hidden/);
  await expect(page.locator("#admin-login-panel")).not.toHaveClass(/hidden/);
  await expect(page.locator("#admin-password")).toHaveValue("");
  await page.locator("#admin-back").click();
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
});

test("admin design lab keeps only homepage and onboarding previews", async ({ page }) => {
  test.setTimeout(120_000);
  await prepare(page);
  await page.evaluate(() => {
    const rows = async () => [];
    window.collectiveSync = {
      getOverview: async () => ({}), getWeakPoints: rows, getSubjectStats: rows,
      getDailyStats: rows, getRecentActivity: rows, getPlayerStats: rows, getQuestionReports: rows
    };
  });
  await page.locator("#admin-open").click();
  await page.locator("#admin-password").fill("0705");
  await page.locator("#admin-login-form button[type=submit]").click();
  await expect(page.locator("#admin-dashboard")).not.toHaveClass(/hidden/);

  await page.locator("#admin-lab-open").click();
  await expect(page.locator("#admin-main-view")).toHaveClass(/hidden/);
  await expect(page.locator("#admin-lab-view")).not.toHaveClass(/hidden/);
  await expect(page.locator(".admin-lab-categories button")).toHaveCount(2);
  await expect(page.locator("[data-lab-category=\"homepage\"]")).toBeVisible();
  await expect(page.locator("[data-lab-category=\"onboarding\"]")).toBeVisible();
  await expect(page.locator("[data-lab-category=\"player-card\"]")).toHaveCount(0);
  await expect(page.locator("#admin-player-card-experiments")).toHaveCount(0);

  await page.locator("[data-lab-category=\"homepage\"]").click();
  const frame = page.frameLocator("#admin-homepage-experiments iframe");
  await expect(page.locator("#admin-homepage-experiments iframe")).toHaveAttribute("sandbox", "allow-same-origin");
  await expect(frame.locator("#screen-dashboard")).toBeVisible();
  await expect(frame.locator(".admin-home-floating-avatar")).toBeVisible();
  await expect(frame.locator(".admin-home-floating-avatar")).toHaveCSS("position", "fixed");
  await expect(frame.locator(".admin-home-floating-avatar")).toHaveCSS("right", "22px");
  await expect(frame.locator(".admin-home-floating-avatar")).toHaveCSS("bottom", "20px");
  await expect(frame.locator("#dashboard-avatar")).toHaveCount(1);
  await expect(frame.locator("#dashboard-avatar img[data-new-gen-avatar=\"yeti\"]")).toHaveAttribute("src", /yeti-sixth-pose\.png$/);
  await expect(frame.locator(".admin-home-floating-avatar img[data-new-gen-avatar=\"yeti\"]")).toHaveAttribute("src", /yeti-sixth-pose\.png$/);
  await expect(frame.locator(".admin-home-floating-avatar img")).toHaveAttribute("alt", "Avatar New Gen : Yeti");

  await page.locator("[data-lab-category=\"onboarding\"]").click();
  await expect(page.locator("#admin-onboarding-lab-panel")).not.toHaveClass(/hidden/);
  await expect(page.locator("#admin-onboarding-previews .admin-onboarding-preview")).toHaveCount(4);
  expect(await page.locator("#admin-onboarding-previews iframe").evaluateAll(frames => frames.length === 4 && frames.every(frame => frame.getAttribute("sandbox") === "allow-same-origin"))).toBe(true);

  await page.locator("#admin-lab-back").click();
  await expect(page.locator("#admin-main-view")).not.toHaveClass(/hidden/);
  await page.locator("#admin-back").click();
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
});
test("PWA install button invokes the browser install prompt once", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    window.__pwaInstallPromptCalls = 0;
    const event = new Event("beforeinstallprompt", { cancelable: true });
    event.prompt = async () => { window.__pwaInstallPromptCalls += 1; };
    event.userChoice = Promise.resolve({ outcome: "accepted" });
    window.dispatchEvent(event);
  });

  await page.locator("#pwa-install-btn").click();
  await expect.poll(() => page.evaluate(() => window.__pwaInstallPromptCalls)).toBe(1);
  await expect(page.locator("#pwa-install-help")).toContainText("L’application est installée");
});

test("settings share buttons trigger exactly one native action", async ({ page }) => {
  await page.addInitScript(() => {
    window.__clipboardWrites = [];
    window.__shareCalls = 0;
    Object.defineProperty(window, "isSecureContext", { configurable: true, value: true });
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async value => { window.__clipboardWrites.push(value); } }
    });
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: async () => { window.__shareCalls += 1; }
    });
  });
  await prepare(page);
  await page.locator("#settings-open").click();

  await page.locator("#settings-copy-link").click();
  await expect.poll(() => page.evaluate(() => window.__clipboardWrites.length)).toBe(1);
  await expect(page.locator("#settings-share-status")).toContainText("Lien copié");

  await page.locator("#settings-share-native").click();
  await expect.poll(() => page.evaluate(() => window.__shareCalls)).toBe(1);
});

test("primary back buttons return to their parent screen from every core study screen", async ({ page }) => {
  await prepare(page);
  const dashboardRoutes = [
    ["#dashboard-sessions-btn", "#screen-sessions", "#sessions-back"],
    ["#dashboard-mistakes-btn", "#screen-mistakes", "#mistakes-back"],
    ["#settings-open", "#screen-settings", "#settings-back"]
  ];

  for (const [openButton, screen, backButton] of dashboardRoutes) {
    await page.locator(openButton).click();
    await expect(page.locator(screen)).toHaveClass(/active/);
    await expect(page.locator(backButton)).toBeVisible();
    await page.locator(backButton).click();
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
  }

  await page.locator("#dashboard-tests-btn").click();
  await expect(page.locator("#screen-tests")).toHaveClass(/active/);
  const testRoutes = [
    ["#dashboard-start", "#screen-n2-world", "#n2-world-back"],
    ["#dashboard-n3-open", "#screen-n3-world", "#n3-world-back"],
    ["#dashboard-vocabulary", "#screen-vocabulary", "#vocabulary-back"],
    ["#dashboard-theme-betsu", "#screen-theme-betsu", "#theme-back"]
  ];

  for (const [openButton, screen, backButton] of testRoutes) {
    await page.locator(openButton).click();
    await expect(page.locator(screen)).toHaveClass(/active/);
    await expect(page.locator(backButton)).toBeVisible();
    await expect(page.locator(backButton)).toHaveText("戻る");
    if (screen === "#screen-vocabulary" || screen === "#screen-theme-betsu") {
      await expect(page.locator(screen + " .subject-page-hero")).toBeVisible();
    }
    await page.locator(backButton).click();
    await expect(page.locator("#screen-tests")).toHaveClass(/active/);
  }

  await page.locator("#dashboard-kanji").click();
  await expect(page.locator("#screen-kanji-study")).toHaveClass(/active/);
  await expect(page.locator("#kanji-tests-back")).toBeVisible();
  await expect(page.locator("#kanji-tests-back")).toHaveText("戻る");
  await page.locator("#kanji-tests-back").click();
  await expect(page.locator("#screen-tests")).toHaveClass(/active/);

  await page.locator("#tests-back").click();
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
});

test("first-time player creation offers all 58 New Gen avatars and persists the selected ID", async ({ page }) => {
  await prepareFirstTime(page);
  await page.locator("#onboarding-intro-next").click();
  await expect(page.locator("#screen-onboarding-avatar")).toHaveClass(/active/);
  await expect(page.locator("#screen-onboarding-avatar [data-avatar-id]")).toHaveCount(58);

  const create = page.locator("#avatar-create-confirm");
  await expect(create).toBeDisabled();
  await page.locator("#screen-onboarding-avatar [data-avatar-id=\"157\"]").click();
  await expect(page.locator("#screen-onboarding-avatar [data-avatar-id=\"157\"]")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#avatar-preview canvas[data-new-gen-avatar-ready]")).toBeVisible();
  await page.locator("#onboarding-name").fill("Phase 3 QA");
  await expect(create).toBeEnabled();
  await create.click();
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
  await expect(page.locator("#kimatsu-avatar-companion .kimatsu-avatar-companion-art canvas[data-new-gen-avatar-ready]")).toBeVisible();

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("n2-player-profile-v1")));
  expect(saved.name).toBe("Phase 3 QA");
  expect(saved.avatarId).toBe(157);
  expect(saved.avatarCatalogVersion).toBe("2026-12-new-gen-v1");
  expect(saved.setupComplete).toBe(true);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await expect(page.locator("#dashboard-avatar")).toBeVisible();
  const dashboardCompanion = page.locator("#kimatsu-avatar-companion");
  await expect(dashboardCompanion.locator(".kimatsu-avatar-companion-art canvas[data-new-gen-avatar-ready]")).toBeVisible();
  await expect(dashboardCompanion).toHaveAttribute("role", "button");
  await expect(dashboardCompanion).toHaveAttribute("aria-label", /.+/);
  await page.locator("#dashboard-avatar").click();
  await expect(page.locator("#screen-profile")).toHaveClass(/active/);
});

test("all 58 New Gen neutral portraits render from their individual crop bounds", async ({ page }) => {
  await prepareFirstTime(page);
  await page.locator("#onboarding-intro-next").click();
  await expect(page.locator("#screen-onboarding-avatar")).toHaveClass(/active/);
  await expect(page.locator("#avatar-catalog [data-new-gen-avatar-id]")).toHaveCount(58);

  await page.evaluate(() => {
    for (const host of document.querySelectorAll("#avatar-catalog [data-new-gen-avatar-id]")) {
      window.NewGenAvatarRuntime.setExpression(host, "neutral");
    }
  });
  await expect.poll(() => page.locator("#avatar-catalog canvas[data-new-gen-avatar-ready]").count()).toBe(58);

  const audit = await page.evaluate(() => window.NewGenAvatarRuntime.getEntries().map(entry => {
    const host = document.querySelector('#avatar-catalog [data-new-gen-avatar-id="' + entry.id + '"]');
    const canvas = host?.querySelector("canvas");
    return {
      id: entry.id,
      ready: Boolean(canvas?.dataset.newGenAvatarReady),
      width: canvas?.width,
      height: canvas?.height,
      expectedWidth: entry.portraitCrop.width * 2,
      expectedHeight: entry.portraitCrop.height * 2
    };
  }));
  expect(audit).toHaveLength(58);
  for (const row of audit) {
    expect(row.ready, "portrait " + row.id + " should load").toBe(true);
    expect(row.width, "portrait " + row.id + " width").toBe(row.expectedWidth);
    expect(row.height, "portrait " + row.id + " height").toBe(row.expectedHeight);
  }
  await screenshot(page, "new-gen-avatar-portraits-all-58");
});

test("all six expressions of all 58 New Gen avatars render without empty crops", async ({ page }) => {
  await prepareFirstTime(page);
  await page.locator("#onboarding-intro-next").click();
  await expect(page.locator("#screen-onboarding-avatar")).toHaveClass(/active/);
  await expect(page.locator("#avatar-catalog [data-new-gen-avatar-id]")).toHaveCount(58);

  for (const expression of ["neutral", "happy", "surprised", "sad", "angry", "cheering"]) {
    await page.evaluate(expressionId => {
      for (const host of document.querySelectorAll("#avatar-catalog [data-new-gen-avatar-id]")) {
        window.NewGenAvatarRuntime.setExpression(host, expressionId);
      }
    }, expression);
    await expect.poll(() =>
      page.locator('#avatar-catalog canvas[data-new-gen-avatar-ready-expression="' + expression + '"]').count()
    ).toBe(58);

    const audit = await page.evaluate(() => [...document.querySelectorAll("#avatar-catalog [data-new-gen-avatar-id]")].map(host => {
      const canvas = host.querySelector("canvas");
      const context = canvas?.getContext("2d", { willReadFrequently: true });
      if (!canvas || !context) return { id: host.dataset.newGenAvatarId, visiblePixels: 0 };
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let visiblePixels = 0;
      for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 32) visiblePixels++;
      return { id: host.dataset.newGenAvatarId, visiblePixels };
    }));
    expect(audit).toHaveLength(58);
    for (const row of audit) {
      expect(row.visiblePixels, expression + " crop for avatar " + row.id + " must not be empty").toBeGreaterThan(500);
    }
    await screenshot(page, "new-gen-avatar-" + expression + "-all-58");
  }
});

test("floating companion opens one actionable random suggestion; player-card avatar opens profile", async ({ page }) => {
  await prepare(page);
  const dashboardAvatar = page.locator("#dashboard-avatar");
  const companion = page.locator("#kimatsu-avatar-companion");
  await expect(dashboardAvatar).toBeVisible();
  await expect(dashboardAvatar).toHaveAttribute("role", "button");
  await expect(dashboardAvatar).toHaveAttribute("tabindex", "0");
  await expect(companion).toBeVisible();
  await expect(companion).toHaveAttribute("role", "button");
  await expect(companion).toHaveAttribute("tabindex", "0");

  const companionCanvas = companion.locator(".new-gen-avatar-canvas");
  await expect(companionCanvas).toHaveAttribute("data-new-gen-avatar-ready", "true");
  const previousExpression = await companionCanvas.getAttribute("data-new-gen-avatar-ready-expression");
  await companion.click();
  const suggestionDialog = page.locator("#avatar-suggestions-dialog");
  await expect(suggestionDialog).toBeVisible();
  await expect(page.locator("#avatar-suggestion-speech")).toBeVisible();
  await expect(page.locator("#avatar-suggestion-speech")).not.toBeEmpty();
  await expect(suggestionDialog.locator(".avatar-suggestions-kicker, #avatar-suggestions-title, .avatar-suggestions-lead")).toHaveCount(0);
  await expect.poll(() => companionCanvas.getAttribute("data-new-gen-avatar-ready-expression")).toMatch(/^(happy|cheering)$/);
  const selected = await page.locator("#avatar-suggestions-dialog").evaluate(el => el.querySelector("#avatar-suggestion-subject")?.textContent);
  expect(["文法N2", "文法N3", "語彙", "漢字", "テーマ別"]).toContain(selected);
  await expect(page.locator("#avatar-suggestion-action")).toBeVisible();
  await page.locator("#avatar-suggestions-close").click();
  await expect.poll(() => companionCanvas.getAttribute("data-new-gen-avatar-ready-expression")).toBe(previousExpression);
  await companion.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#avatar-suggestions-dialog")).toBeVisible();
  await page.locator("#avatar-suggestions-close").click();
  await dashboardAvatar.click();
  await expect(page.locator("#screen-profile")).toHaveClass(/active/);

  const profileAvatar = page.locator("#profile-avatar");
  await expect(profileAvatar).toBeVisible();
  await expect(profileAvatar).toHaveAttribute("role", "button");
  await profileAvatar.focus();
  await page.keyboard.press("Space");
  await expect.poll(() => profileAvatar.locator(".avatar-3d").getAttribute("class")).toContain("avatar-click-replay");

  await page.locator("#settings-open").click();
  await page.locator("#settings-language-select").selectOption("en");

  await page.emulateMedia({ reducedMotion: "reduce" });
  const animationName = await profileAvatar.locator(".new-gen-avatar-art canvas").evaluate(element => getComputedStyle(element).animationName);
  expect(animationName).toBe("none");
});

test("N2 question reports submit the current question context exactly once", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    window.__submittedQuestionReports = [];
    window.collectiveSync = { reportQuestion: async payload => { window.__submittedQuestionReports.push(payload); return true; } };
  });
  page.on("dialog", async dialog => {
    if (dialog.type() === "prompt") await dialog.accept("Erreur de formulation à vérifier");
    else await dialog.accept();
  });

  await openTests(page);


  await page.locator("#dashboard-start").click();
  await page.locator("[data-n2-block='1']").click();
  await page.locator("#n2-start-test").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await page.locator("#report-question-btn").click();

  await expect.poll(() => page.evaluate(() => window.__submittedQuestionReports.length)).toBe(1);
  const report = await page.evaluate(() => window.__submittedQuestionReports[0]);
  expect(report.subject_id).toBe("grammar-n2");
  expect(report.question_prompt).not.toBe("");
  expect(report.question_choices.length).toBeGreaterThan(1);
  expect(report.issue_details).toBe("Erreur de formulation à vérifier");
});

test("N3 question reports submit the current question context exactly once", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    window.__submittedQuestionReports = [];
    window.collectiveSync = { reportQuestion: async payload => { window.__submittedQuestionReports.push(payload); return true; } };
  });
  page.on("dialog", async dialog => {
    if (dialog.type() === "prompt") await dialog.accept("Traduction à vérifier");
    else await dialog.accept();
  });

  await openTests(page);


  await page.locator("#dashboard-n3-open").click();
  await page.locator("[data-n3-block='1']").click();
  await page.locator("#n3-start-test").click();
  await expect(page.locator("#screen-n3-quiz")).toHaveClass(/active/);
  await page.locator("#n3-report-question-btn").click();

  await expect.poll(() => page.evaluate(() => window.__submittedQuestionReports.length)).toBe(1);
  const report = await page.evaluate(() => window.__submittedQuestionReports[0]);
  expect(report.subject_id).toBe("n3-grammar");
  expect(report.question_prompt).not.toBe("");
  expect(report.question_choices.length).toBeGreaterThan(1);
  expect(report.issue_details).toBe("Traduction à vérifier");
});

test("kanji question reports submit the current word context exactly once", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    window.__submittedQuestionReports = [];
    window.collectiveSync = { reportQuestion: async payload => { window.__submittedQuestionReports.push(payload); return true; } };
  });
  page.on("dialog", async dialog => {
    if (dialog.type() === "confirm") await dialog.accept();
    else if (dialog.type() === "prompt") await dialog.accept("Lecture à vérifier");
    else await dialog.accept();
  });

  await openTests(page);


  await page.locator("#dashboard-kanji").click();
  await page.locator("[data-range='0']").click();
  await page.locator("#kanji-start-selected").click();
  await expect(page.locator("#kanji-report-question-btn")).toBeVisible();
  await page.locator("#kanji-report-question-btn").click();

  await expect.poll(() => page.evaluate(() => window.__submittedQuestionReports.length)).toBe(1);
  const report = await page.evaluate(() => window.__submittedQuestionReports[0]);
  expect(report.subject_id).toBe("kanji");
  expect(report.question_prompt).not.toBe("");
  expect(report.question_choices.length).toBeGreaterThan(1);
  expect(report.issue_details).toBe("Lecture à vérifier");
});

test("vocabulary history opens the real session result and deletes its saved record", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(() => {
    const bank = window.VOCABULARY_QUIZ_DATA?.questions || [];
    const index = bank.findIndex(question => Array.isArray(question.choices) && question.choices.length > 1);
    if (index < 0) throw new Error("Vocabulary bank has no usable question");
    const question = bank[index];
    const wrong = (question.answer + 1) % question.choices.length;
    const sessionId = "audit-vocabulary-history-details-delete";
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify([{
      sessionId, subjectId: "vocabulary", subjectLabel: "語彙", vocabularyCategory: "all",
      createdAt: "2026-12-07T08:00:00.000Z", updatedAt: "2026-12-07T08:05:00.000Z",
      completed: true, paused: false, mode: "classic", modeLabel: "Classique",
      order: [index], index: 1, answers: { "0": wrong }, fifties: 0, usedFifty: {}
    }]));
    return { sessionId, term: question.term, example: question.example || question.sentence, correct: question.choices[question.answer], wrong: question.choices[wrong] };
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="view-details"]').click();
  await expect(page.locator("#screen-result")).toHaveClass(/active/);
  await expect(page.locator("#screen-result")).toContainText(fixture.term);
  if (fixture.example) await expect(page.locator("#screen-result")).toContainText(fixture.example);
  await expect(page.locator("#screen-result")).toContainText(fixture.correct);
  await expect(page.locator("#screen-result")).toContainText(fixture.wrong);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const deletable = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await deletable.locator("summary").click();
  page.once("dialog", dialog => dialog.accept());
  await deletable.locator('[data-action="delete"]').click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]").length)).toBe(0);
  await expect(page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])')).toHaveCount(0);
});

test("saved session details, resume and delete controls stay functional", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify([{
      sessionId: "audit-secondary-session-actions",
      subjectId: "grammar-n2",
      subjectLabel: "文法 N2",
      createdAt: "2026-12-04T09:00:00.000Z",
      updatedAt: "2026-12-04T09:05:00.000Z",
      completed: false,
      paused: false,
      mode: "classic",
      modeLabel: "Classique",
      experienceMode: "classic",
      order: [0],
      index: 0,
      answers: {},
      fifties: 0,
      usedFifty: {}
    }]));
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="audit-secondary-session-actions"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await expect(card.locator('[data-action="view-details"]')).toBeVisible();
  await card.locator('[data-action="view-details"]').click();
  await expect(page.locator("#screen-result")).toHaveClass(/active/);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const resumedCard = page.locator('.saved-session:has([data-id="audit-secondary-session-actions"])');
  await resumedCard.locator("summary").click();
  await expect(resumedCard.locator('[data-action="resume"]')).toBeVisible();
  await resumedCard.locator('[data-action="resume"]').click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).not.toBeEmpty();

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const deletableCard = page.locator('.saved-session:has([data-id="audit-secondary-session-actions"])');
  await deletableCard.locator("summary").click();
  await expect(deletableCard.locator('[data-action="delete"]')).toBeVisible();
  page.once("dialog", dialog => dialog.accept());
  await deletableCard.locator('[data-action="delete"]').click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]").length)).toBe(0);
  await expect(page.locator("#sessions-list")).toContainText("Aucune session");
});

test("N2 base history opens the result for a real grammar question and deletes it", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(() => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const index = bank.findIndex(question => Array.isArray(question.choices) && question.choices.length > 1 && Number.isInteger(question.answer));
    if (index < 0) throw new Error("N2 base bank has no usable question");
    const question = bank[index], wrong = (question.answer + 1) % question.choices.length;
    const sessionId = "audit-n2-base-history-details-delete";
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify([{
      sessionId, subjectId: "grammar-n2", subjectLabel: "文法 N2",
      createdAt: "2026-12-07T08:00:00.000Z", updatedAt: "2026-12-07T08:05:00.000Z",
      completed: true, paused: false, mode: "classic", modeLabel: "Classique",
      order: [index], index: 1, answers: { "0": wrong }, fifties: 0, usedFifty: {}
    }]));
    return { sessionId, sentence: question.kind === "blank" ? question.prompt.replace(/（[　\s]*）/, question.choices[question.answer]) : question.prompt + question.choices[question.answer], correct: question.choices[question.answer], wrong: question.choices[wrong] };
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="view-details"]').click();
  await expect(page.locator("#screen-result")).toHaveClass(/active/);
  
  await expect(page.locator("#screen-result")).toContainText(fixture.correct);
  await expect(page.locator("#screen-result")).toContainText(fixture.wrong);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const deletable = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await deletable.locator("summary").click();
  page.once("dialog", dialog => dialog.accept());
  await deletable.locator('[data-action="delete"]').click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]").length)).toBe(0);
  await expect(page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])')).toHaveCount(0);
});

test("N2 base saved sessions resume the exact question and its translation", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const firstIndex = bank.findIndex(question => question.translationIndex === 0);
    const secondIndex = bank.findIndex(question => question.translationIndex === 1);
    if (firstIndex < 0 || secondIndex < 0) throw new Error("Two N2 base questions are required");
    window.ACTIVE_QUIZ_DATA = window.GRAMMAR_QUIZ_DATA;
    window.startSession("classic", [firstIndex, secondIndex], 2);
  });
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);

  const firstWrong = await wrongChoiceIndex(page, "classic");
  await page.locator("#options button").nth(firstWrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await page.locator("#next-btn").click();

  const saved = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.subjectId === "grammar-n2");
    const question = window.GRAMMAR_QUIZ_DATA.questions[session.order[session.index]];
    return {
      sessionId: session.sessionId,
      order: session.order,
      index: session.index,
      answers: session.answers,
      prompt: question.prompt,
      translationIndex: question.translationIndex,
      translation: window.N2_QUESTION_TRANSLATIONS?.fr?.[question.translationIndex]
    };
  });
  expect(saved.order).toHaveLength(2);
  expect(saved.index).toBe(1);
  expect(saved.answers).toEqual({ "0": firstWrong });
  expect(saved.translationIndex).toBeGreaterThanOrEqual(0);
  expect(saved.translation).toBeTruthy();

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();

  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).toContainText(saved.prompt);
  await expect(page.locator("#question-prompt")).toHaveAttribute("data-translation-index", String(saved.translationIndex));
  const restoredAnswers = await page.evaluate(() => ({ ...state.answers }));
  expect(restoredAnswers).toEqual(saved.answers);

  const secondWrong = await wrongChoiceIndex(page, "classic");
  await page.locator("#options button").nth(secondWrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(saved.translation);
});

test("mistake notebook search and subject filters update the visible results", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    const question = window.GRAMMAR_QUIZ_DATA.questions[0];
    const wrong = question.answer === 0 ? 1 : 0;
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify([{
      sessionId: "audit-secondary-mistake-controls",
      subjectId: "grammar-n2",
      subjectLabel: "文法 N2",
      createdAt: "2026-12-04T08:00:00.000Z",
      updatedAt: "2026-12-04T08:05:00.000Z",
      completed: true,
      mode: "classic",
      experienceMode: "classic",
      order: [0],
      answers: { "0": wrong },
      fifties: 0,
      usedFifty: {}
    }]));
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-mistakes-btn").click();
  const cards = page.locator("#mistake-notebook-list .mistake-notebook-accordion");
  await expect(cards).toHaveCount(1);
  const title = (await cards.first().locator(".mistake-notebook-summary-title").innerText()).trim();
  await page.locator("#mistake-notebook-search").fill(title);
  await expect(cards).toHaveCount(1);
  await page.locator("#mistake-notebook-search").fill("aucun-resultat-audit");
  await expect(cards).toHaveCount(0);
  await page.locator("#mistake-notebook-search").fill("");
  await page.locator('[data-mistake-filter="kanji"]').click();
  await expect(cards).toHaveCount(0);
  await expect(page.locator('[data-mistake-filter="kanji"]')).toHaveAttribute("aria-pressed", "true");
  await page.locator('[data-mistake-filter="grammar"]').click();
  await expect(cards).toHaveCount(1);
  await expect(page.locator('[data-mistake-filter="grammar"]')).toHaveAttribute("aria-pressed", "true");
});

test("collective dashboard refresh reloads figures and back navigation returns home", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    window.__collectiveRefreshCount = 0;
    window.collectiveSync = {
      ready: Promise.resolve(true),
      getOverview: async () => {
        window.__collectiveRefreshCount += 1;
        return { participants: 2, total_answers: 4, correct_answers: 3, my_answers: 2, completed_sessions: 1 };
      },
      getWeakPoints: async () => [],
      getSubjectStats: async () => []
    };
  });
  await page.locator("#dashboard-collective-btn").click();
  await expect(page.locator("#screen-collective")).toHaveClass(/active/);
  await expect.poll(() => page.evaluate(() => window.__collectiveRefreshCount)).toBeGreaterThan(0);
  await expect(page.locator("#collective-participants")).toHaveText("2");
  const refreshCountBeforeClick = await page.evaluate(() => window.__collectiveRefreshCount);
  await page.locator("#collective-refresh").click();
  await expect.poll(() => page.evaluate(() => window.__collectiveRefreshCount)).toBe(refreshCountBeforeClick + 1);
  await page.locator("#collective-back").click();
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
});

test("theme-by-theme question reports submit the active question context once", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    window.__submittedQuestionReports = [];
    window.collectiveSync = {
      reportQuestion: async payload => {
        window.__submittedQuestionReports.push(payload);
        return true;
      }
    };
  });
  page.on("dialog", async dialog => {
    if (dialog.type() === "prompt") await dialog.accept("Question thématique à corriger");
    else await dialog.accept();
  });
  await openTests(page);

  await page.locator("#dashboard-theme-betsu").click();
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await page.locator("[data-theme-cat='grammar']").click();
  await page.locator("[data-theme-ch='all']").click();
  await page.locator("#theme-selection-start").click();
  await expect(page.locator("#theme-practice-panel")).toBeVisible();
  await page.locator("#theme-report-question-btn").click();
  await expect.poll(() => page.evaluate(() => window.__submittedQuestionReports.length)).toBe(1);
  const report = await page.evaluate(() => window.__submittedQuestionReports[0]);
  expect(report.subject_id).toContain("theme-betsu");
  expect(report.question_prompt).not.toBe("");
  expect(report.issue_details).toBe("Question thématique à corriger");
});


test("KOToba-01 cross-module translation defects reproduce in the real browser runtime", async ({ page }) => {
  await prepare(page);
  const result = await page.evaluate(() => {
    const mixedBank = {
      _randomAll: true,
      questions: [
        {
          id: "audit-mixed-n3",
          _sourceSubject: "n3",
          prompt: "日本語の問題文",
          choices: ["選択肢A", "選択肢B"],
          answer: 0,
          promptTranslations: { fr: "Traduction N3 attendue" },
          translationIndex: -1
        },
        {
          id: "audit-mixed-kanji",
          _sourceSubject: "kanji",
          prompt: "日本語の問題文",
          choices: ["選択肢A", "選択肢B"],
          answer: 0,
          meaning: "日本語の例文",
          translationIndex: -1
        }
      ]
    };
    window.ACTIVE_QUIZ_DATA = mixedBank;
    window.startSession("classic", [0, 1], 2);
    const saved = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]")
      .find(session => session.subjectId === "random-all");
    const restored = window.sessionQuizBank(saved);
    const n3Translation = window.localizedTranslation(mixedBank.questions[0]);
    const bossTranslation = window.localizedTranslation({
      id: "audit-boss-kanji",
      _sourceSubject: "kanji",
      meaning: "彼は毎朝駅まで歩いている。"
    });
    const themeTranslation = window.localizedTranslation({
      id: "audit-theme-grammar",
      _sourceSubject: "theme-betsu-grammar",
      meaning: "Glose française disponible"
    });
    const legacyQuestion = {
      id: "audit-legacy-n3",
      _sourceSubject: "n3-grammar",
      promptTranslations: { fr: "Traduction N3 attendue" },
      translationIndex: -1
    };
    const legacyBank = window.sessionQuizBank({
      subjectId: "n3-grammar",
      n3QuestionBank: [legacyQuestion],
      order: [0]
    });
    const legacyTranslation = window.localizedTranslation(legacyBank.questions[0]);
    return {
      savedSubject: saved?.subjectId,
      savedMixedBank: Boolean(saved?.randomAllQuestionBank),
      restoredIsN2: restored === window.GRAMMAR_QUIZ_DATA,
      restoredQuestionIds: restored.questions.slice(0, 2).map(question => question.id),
      expectedMixedIds: mixedBank.questions.map(question => question.id),
      n3Translation,
      bossTranslation,
      themeTranslation,
      legacySource: legacyBank.questions[0]._sourceSubject,
      legacyTranslation
    };
  });

  expect(result.savedSubject).toBe("random-all");
  expect(result.savedMixedBank).toBe(true);
  expect(result.restoredIsN2).toBe(false);
  expect(result.restoredQuestionIds).toEqual(result.expectedMixedIds);
  expect(result.n3Translation).toBe("Traduction N3 attendue");
  expect(result.bossTranslation).toBe("La traduction n’est pas disponible dans cette langue.");
  expect(result.themeTranslation).toBe("La traduction n’est pas disponible dans cette langue.");
  expect(result.legacySource).toBe("n3-grammar");
  expect(result.legacyTranslation).toBe("Traduction N3 attendue");
});



async function openTrainingModes(page) {
  await page.evaluate(() => document.getElementById("dashboard-training").click());
  await expect(page.locator("#screen-training")).toHaveClass(/active/);
}

async function wrongChoiceIndex(page, mode) {
  return page.evaluate(mode => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions
      .filter(item => item.mode === mode)
      .sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime())[0];
    const bank = window.ACTIVE_QUIZ_DATA;
    const question = session && bank?.questions?.[session.order?.[session.index]];
    if (!question || !Array.isArray(question.choices) || !Number.isInteger(question.answer)) {
      throw new Error("Could not resolve the active question for mode " + mode);
    }
    return (question.answer + 1) % question.choices.length;
  }, mode);
}

test("Random All history opens its mixed-source result and deletes the saved session", async ({ page }) => {
  await prepare(page);
  await page.locator('#random-all-counts [data-random-count="10"]').click();
  await page.locator("#random-all-start").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  const fixture = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.subjectId === "random-all");
    if (!session?.randomAllQuestionBank?.length) throw new Error("Random All mixed bank was not saved");
    const question = session.randomAllQuestionBank[session.order[0]];
    if (!question?.choices?.length) throw new Error("Random All first question has no choices");
    const wrong = (question.answer + 1) % question.choices.length;
    session.answers = { "0": wrong };
    session.index = session.order.length;
    session.completed = true;
    session.updatedAt = new Date().toISOString();
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify(sessions));
    return { sessionId: session.sessionId, sentence: question.kind === "blank" ? question.prompt.replace(/（[　\s]*）/, question.choices[question.answer]) : question.prompt + question.choices[question.answer], correct: question.choices[question.answer], wrong: question.choices[wrong] };
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="view-details"]').click();
  await expect(page.locator("#screen-result")).toHaveClass(/active/);
  
  await expect(page.locator("#screen-result")).toContainText(fixture.correct);
  await expect(page.locator("#screen-result")).toContainText(fixture.wrong);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const deletable = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await deletable.locator("summary").click();
  page.once("dialog", dialog => dialog.accept());
  await deletable.locator('[data-action="delete"]').click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]").length)).toBe(0);
  await expect(page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])')).toHaveCount(0);
});

test("Random All keeps its exact mixed bank when a saved session is restored", async ({ page }) => {
  await prepare(page);
  await page.locator('#random-all-counts [data-random-count="10"]').click();
  await expect(page.locator('#random-all-counts [data-random-count="10"]')).toHaveAttribute("aria-pressed", "true");
  await page.locator("#random-all-start").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).not.toBeEmpty();

  const saved = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.subjectId === "random-all");
    return session && {
      sessionId: session.sessionId,
      ids: session.randomAllQuestionBank?.map(question => question.id) || [],
      sources: [...new Set((session.randomAllQuestionBank || []).map(question => question._sourceSubject))]
    };
  });
  expect(saved).not.toBeNull();
  expect(saved.ids).toHaveLength(10);
  expect(new Set(saved.ids).size).toBe(10);
  expect(saved.sources.length).toBeGreaterThan(1);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);

  const restored = await page.evaluate(() => ({
    randomAll: window.ACTIVE_QUIZ_DATA?._randomAll === true,
    ids: window.ACTIVE_QUIZ_DATA?.questions?.map(question => question.id) || []
  }));
  expect(restored.randomAll).toBe(true);
  expect(restored.ids).toEqual(saved.ids);
});

test("saved session banks restore their exact source snapshots across modules", async ({ page }) => {
  await prepare(page);
  const restored = await page.evaluate(() => {
    const fixtures = {
      n3: [{ id: "audit-session-n3", _sourceSubject: "n3-grammar" }],
      kanji: [{ id: "audit-session-kanji", _sourceSubject: "kanji" }],
      boss: [{ id: "audit-session-boss", _sourceSubject: "grammar" }],
      theme: [{ id: "audit-session-theme-kanji", _sourceSubject: "theme-betsu-kanji" }],
      smart: [{ id: "audit-session-smart", _sourceSubject: "grammar" }]
    };
    const sessions = [
      { subjectId: "n3-grammar", n3QuestionBank: fixtures.n3 },
      { subjectId: "kanji", kanjiQuestionBank: fixtures.kanji },
      { subjectId: "boss-mix", bossQuestionBank: fixtures.boss },
      { subjectId: "theme-betsu-kanji", themeQuestionBank: fixtures.theme },
      { subjectId: "smart-review", smartQuestionBank: fixtures.smart },
      { subjectId: "vocabulary" }
    ];
    const banks = sessions.map(session => window.sessionQuizBank(session));
    return {
      n3: banks[0].questions.map(question => question.id),
      kanji: banks[1].questions.map(question => question.id),
      boss: banks[2].questions.map(question => question.id),
      theme: banks[3].questions.map(question => question.id),
      smart: banks[4].questions.map(question => question.id),
      vocabularyUsesVocabularyBank: banks[5] === window.VOCABULARY_QUIZ_DATA,
      randomAllMissing: window.sessionQuizBank({ subjectId: "random-all" }).questions.length,
      themeMissing: window.sessionQuizBank({ subjectId: "theme-betsu-kanji" }).questions.length
    };
  });

  expect(restored).toEqual({
    n3: ["audit-session-n3"],
    kanji: ["audit-session-kanji"],
    boss: ["audit-session-boss"],
    theme: ["audit-session-theme-kanji"],
    smart: ["audit-session-smart"],
    vocabularyUsesVocabularyBank: true,
    randomAllMissing: 0,
    themeMissing: 0
  });
});

test("Theme-betsu saved sessions restore their exact bank and keep glosses out of sentence translation", async ({ page }) => {
  await prepare(page);
  const saved = await page.evaluate(() => {
    const questions = [
      {
        id: "audit-theme-resume-q1",
        prompt: "テーマ別保存済み文法問題",
        choices: ["誤答の選択肢", "正解の選択肢"],
        answer: 1,
        kind: "blank",
        grammarName: "〜に限って",
        meaning: "Glose thème-betsu à conserver comme explication",
        example: "彼に限って、そんなことはしない。",
        _sourceSubject: "theme-betsu-grammar"
      },
      {
        id: "audit-theme-resume-q2",
        prompt: "テーマ別保存済み二問目",
        choices: ["選択肢A", "正解B"],
        answer: 1,
        kind: "blank",
        grammarName: "〜に限って",
        meaning: "Deuxième glose",
        _sourceSubject: "theme-betsu-grammar"
      }
    ];
    const ok = window.themeBetsuBridge.save({
      sessionId: "audit-theme-session-resume",
      createdAt: "2026-12-06T00:00:00.000Z",
      updatedAt: "2026-12-06T00:01:00.000Z",
      category: "grammar",
      chapter: 2,
      questions,
      answers: {},
      completed: false
    });
    const session = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]")
      .find(item => item.sessionId === "audit-theme-session-resume");
    return { ok, ids: session?.themeQuestionBank?.map(question => question.id) || [] };
  });
  expect(saved.ok).toBe(true);
  expect(saved.ids).toEqual(["audit-theme-resume-q1", "audit-theme-resume-q2"]);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="audit-theme-session-resume"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();

  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await expect(page.locator("#theme-question-prompt")).toHaveText("テーマ別保存済み文法問題");
  await expect(page.locator(".theme-option")).toHaveCount(2);
  await expect(page.locator(".theme-option").nth(0)).toContainText("誤答の選択肢");
  await expect(page.locator(".theme-option").nth(1)).toContainText("正解の選択肢");

  await page.locator(".theme-option").nth(0).click();
  await expect(page.locator("#theme-feedback")).toBeVisible();
  await expect(page.locator("#theme-feedback")).not.toContainText("Glose thème-betsu à conserver comme explication");

  const persisted = await page.evaluate(() => {
    const session = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]")
      .find(item => item.sessionId === "audit-theme-session-resume");
    return {
      ids: session.themeQuestionBank.map(question => question.id),
      answers: session.answers
    };
  });
  expect(persisted.ids).toEqual(["audit-theme-resume-q1", "audit-theme-resume-q2"]);
  expect(persisted.answers).toEqual({ "0": 0 });
});

test("Boss mode mixes all three sources and updates the heart counter after a mistake", async ({ page }) => {
  await prepare(page);
  await openTrainingModes(page);
  await page.evaluate(() => startSelectedMode("boss"));
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#boss-hud")).toBeVisible();
  await expect(page.locator("#boss-player-hud")).toBeVisible();
  await expect(page.locator("#boss-hearts")).toHaveText("♥♥♥");

  const bank = await page.evaluate(() => ({
    count: window.ACTIVE_QUIZ_DATA?.questions?.length || 0,
    sources: [...new Set((window.ACTIVE_QUIZ_DATA?.questions || []).map(question => question._sourceSubject))]
  }));
  expect(bank.count).toBe(20);
  expect(bank.sources).toEqual(expect.arrayContaining(["grammar", "vocabulary", "kanji"]));

  const wrong = await wrongChoiceIndex(page, "boss");
  await page.locator("#options button").nth(wrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#boss-hearts")).toHaveText("♥♥♡");
});

test("Boss history opens the mixed-session result and deletes the saved record", async ({ page }) => {
  await prepare(page);
  await openTrainingModes(page);
  await page.evaluate(() => startSelectedMode("boss"));
  const fixture = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.subjectId === "boss-mix");
    const bank = session?.bossQuestionBank || window.ACTIVE_QUIZ_DATA?.questions || [];
    const questionIndex = session?.order?.[0];
    const question = bank[questionIndex];
    if (!question || !Array.isArray(question.choices) || question.choices.length < 2 || !Number.isInteger(question.answer)) {
      throw new Error("Could not resolve a real active Boss question from its saved bank");
    }
    const wrong = (question.answer + 1) % question.choices.length;
    const sessionId = "audit-boss-history-details-delete";
    session.sessionId = sessionId;
    session.completed = true;
    session.index = session.order.length;
    session.answers = { "0": wrong };
    session.updatedAt = new Date().toISOString();
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify([session]));
    return { sessionId, sentence: question.kind === "blank" ? question.prompt.replace(/（[　\s]*）/, question.choices[question.answer]) : question.prompt + question.choices[question.answer], correct: question.choices[question.answer], wrong: question.choices[wrong] };
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="view-details"]').click();
  await expect(page.locator("#screen-result")).toHaveClass(/active/);
  
  await expect(page.locator("#screen-result")).toContainText(fixture.correct);
  await expect(page.locator("#screen-result")).toContainText(fixture.wrong);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const deletable = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await deletable.locator("summary").click();
  page.once("dialog", dialog => dialog.accept());
  await deletable.locator('[data-action="delete"]').click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]").length)).toBe(0);
  await expect(page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])')).toHaveCount(0);
});

test("Boss saved sessions resume the exact mixed bank and heart state", async ({ page }) => {
  await prepare(page);
  await openTrainingModes(page);
  await page.evaluate(() => startSelectedMode("boss"));
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);

  const firstWrong = await wrongChoiceIndex(page, "boss");
  await page.locator("#options button").nth(firstWrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#boss-hearts")).toHaveText("♥♥♡");
  await page.locator("#next-btn").click();

  const saved = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.subjectId === "boss-mix");
    const bank = session.bossQuestionBank || [];
    const current = bank[session.order[session.index]];
    return {
      sessionId: session.sessionId,
      bankKeys: bank.map(question => String(question.id || question._sourceSubject + "|" + question.prompt)),
      sources: [...new Set(bank.map(question => question._sourceSubject))].sort(),
      order: session.order,
      index: session.index,
      answers: session.answers,
      hearts: session.boss?.hearts,
      prompt: current?.prompt,
      source: current?._sourceSubject
    };
  });
  expect(saved.bankKeys).toHaveLength(20);
  expect(new Set(saved.bankKeys).size).toBe(20);
  expect(saved.sources).toEqual(expect.arrayContaining(["grammar", "kanji", "n3", "vocabulary"]));
  expect(saved.sources.some(source => source.startsWith("theme-betsu-"))).toBeTruthy();
  expect(saved.index).toBe(1);
  expect(saved.answers).toEqual({ "0": firstWrong });
  expect(saved.hearts).toBe(2);
  expect(saved.prompt).toBeTruthy();

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();

  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#boss-hud")).toBeVisible();
  await expect(page.locator("#boss-hearts")).toHaveText("♥♥♡");
  await expect(page.locator("#question-prompt")).toContainText(saved.prompt);
  const restored = await page.evaluate(() => {
    const bank = window.ACTIVE_QUIZ_DATA?.questions || [];
    const current = bank[state.order[state.index]];
    return {
      bankKeys: bank.map(question => String(question.id || question._sourceSubject + "|" + question.prompt)),
      sources: [...new Set(bank.map(question => question._sourceSubject))].sort(),
      order: state.order,
      index: state.index,
      answers: { ...state.answers },
      hearts: state.boss?.hearts,
      source: current?._sourceSubject,
      prompt: current?.prompt
    };
  });
  expect(restored.bankKeys).toEqual(saved.bankKeys);
  expect(restored.sources).toEqual(saved.sources);
  expect(restored.order).toEqual(saved.order);
  expect(restored.index).toBe(saved.index);
  expect(restored.answers).toEqual(saved.answers);
  expect(restored.hearts).toBe(saved.hearts);
  expect(restored.source).toBe(saved.source);
  expect(restored.prompt).toBe(saved.prompt);
});

test("Boss grammar and vocabulary feedback match the exact active source question", async ({ page }) => {
  await prepare(page);
  await openTrainingModes(page);
  await page.evaluate(() => startSelectedMode("boss"));
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);

  const fixtures = await page.evaluate(() => {
    const bossBank = window.ACTIVE_QUIZ_DATA?.questions || [];
    const grammar = bossBank.find(question =>
      question._sourceSubject === "grammar" &&
      Array.isArray(question.choices) && Number.isInteger(question.answer)
    );
    const vocabulary = bossBank.find(question =>
      question._sourceSubject === "vocabulary" &&
      Array.isArray(question.choices) && Number.isInteger(question.answer)
    );
    if (!grammar || !vocabulary) throw new Error("Boss feedback source fixtures are unavailable");

    const questions = [
      { ...grammar, _sourceSubject: "grammar", id: "audit-boss-grammar-feedback" },
      { ...vocabulary, _sourceSubject: "vocabulary", id: "audit-boss-vocabulary-feedback" }
    ];
    window.ACTIVE_QUIZ_DATA = { questions };
    state.bossQuestionBank = questions.map(question => ({ ...question }));
    state.order = [0, 1];
    state.index = 0;
    state.answers = {};
    renderQuestion();

    return questions.map(question => ({
      source: question._sourceSubject,
      expected: question._sourceSubject === "vocabulary"
        ? window.localizedVocabularyDefinition(question)
        : window.localizedTranslation(question),
      answer: question.answer,
      choices: question.choices.length
    }));
  });

  expect(fixtures.map(item => item.source)).toEqual(["grammar", "vocabulary"]);
  for (let index = 0; index < fixtures.length; index += 1) {
    const fixture = fixtures[index];
    expect(fixture.expected).toBeTruthy();
    const wrong = (fixture.answer + 1) % fixture.choices;
    await page.locator("#options button").nth(wrong).click();
    await expect(page.locator("#feedback")).toBeVisible();
    await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.expected);
    if (index === 0) {
      await page.locator("#next-btn").click();
      await expect(page.locator("#question-prompt")).not.toBeEmpty();
    }
  }
});

test("Boss kanji feedback never presents the Japanese example as a translation", async ({ page }) => {
  await prepare(page);
  await openTrainingModes(page);
  await page.evaluate(() => startSelectedMode("boss"));
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);

  const fixture = await page.evaluate(() => {
    const bank = window.ACTIVE_QUIZ_DATA?.questions || [];
    const index = bank.findIndex(question => question._sourceSubject === "kanji");
    if (index < 0) throw new Error("Boss bank does not contain a kanji question");
    const question = bank[index];
    state.order = [index];
    state.index = 0;
    state.answers = {};
    renderQuestion();
    return {
      source: question._sourceSubject,
      example: question.example,
      prompt: question.prompt
    };
  });
  expect(fixture.source).toBe("kanji");
  expect(fixture.example).toBeTruthy();

  const wrong = await wrongChoiceIndex(page, "boss");
  await page.locator("#options button").nth(wrong).click();
  const translation = page.locator("#feedback .feedback-translation");
  await expect(translation).toHaveText("La traduction n’est pas disponible dans cette langue.");
  await expect(translation).not.toContainText(fixture.example);
});

test("Survival restores the exact localized feedback for an answered question", async ({ page }) => {
  await prepare(page);
  await openTrainingModes(page);
  await page.evaluate(() => startSelectedMode("survival"));
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  const fixture = await page.evaluate(() => {
    const question = window.ACTIVE_QUIZ_DATA.questions[state.order[state.index]];
    return { prompt: question.prompt, answer: question.answer, expected: window.localizedTranslation(question) };
  });
  expect(fixture.expected).toBeTruthy();
  await page.locator("#options button").nth(fixture.answer).click();
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.expected);
  const saved = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.mode === "survival");
    return session && { sessionId: session.sessionId, index: session.index, answers: session.answers };
  });
  expect(saved).toBeTruthy();
  expect(saved.answers[String(saved.index)]).toBe(fixture.answer);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#survival-life-notice")).toBeVisible();
  await expect(page.locator("#question-prompt")).toContainText(fixture.prompt);
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.expected);
  await expect(page.locator("#next-btn")).toBeVisible();
});

test("Time Attack restores the exact localized feedback for an answered question", async ({ page }) => {
  await prepare(page);
  await openTrainingModes(page);
  await page.evaluate(() => startSelectedMode("timed"));
  await expect(page.locator("#screen-timed-select")).toHaveClass(/active/);
  await page.locator('[data-time-attack-subject="all"]').click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  const fixture = await page.evaluate(() => {
    const question = window.ACTIVE_QUIZ_DATA.questions[state.order[state.index]];
    return { prompt: question.prompt, answer: question.answer, expected: window.localizedTranslation(question) };
  });
  expect(fixture.expected).toBeTruthy();
  await page.locator("#options button").nth(fixture.answer).click();
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.expected);
  const saved = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.mode === "timed");
    return session && { sessionId: session.sessionId, index: session.index, answers: session.answers, deadline: session.timeDeadline };
  });
  expect(saved).toBeTruthy();
  expect(saved.answers[String(saved.index)]).toBe(fixture.answer);
  expect(saved.deadline).toBeGreaterThan(Date.now());
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).toContainText(fixture.prompt);
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.expected);
  await expect(page.locator("#question-count")).toContainText(/\d+:\d{2}/);
  await expect(page.locator("#next-btn")).toBeVisible();
});
test("Survival mode ends the session after the first incorrect answer", async ({ page }) => {
  await prepare(page);
  await openTrainingModes(page);
  await page.evaluate(() => startSelectedMode("survival"));
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#survival-life-notice")).toBeVisible();

  const wrong = await wrongChoiceIndex(page, "survival");
  await page.locator("#options button").nth(wrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#screen-result")).toHaveClass(/active/, { timeout: 5_000 });
});

test("Survival saved sessions resume the exact question and one-life mode", async ({ page }) => {
  await prepare(page);
  await openTrainingModes(page);
  await page.evaluate(() => startSelectedMode("survival"));
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#survival-life-notice")).toBeVisible();

  const firstAnswer = await page.evaluate(() => {
    const question = window.ACTIVE_QUIZ_DATA.questions[state.order[state.index]];
    return question.answer;
  });
  await page.locator("#options button").nth(firstAnswer).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await page.locator("#next-btn").click();

  const saved = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.mode === "survival");
    const bank = window.GRAMMAR_QUIZ_DATA.questions;
    const question = bank[session.order[session.index]];
    return session && {
      sessionId: session.sessionId,
      subject: session.subjectId,
      mode: session.mode,
      order: session.order,
      index: session.index,
      answers: session.answers,
      prompt: question?.prompt
    };
  });
  expect(saved).toBeTruthy();
  expect(saved.subject).toBe("grammar-n2");
  expect(saved.mode).toBe("survival");
  expect(saved.index).toBe(1);
  expect(saved.answers).toEqual({ "0": firstAnswer });
  expect(saved.prompt).toBeTruthy();

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();

  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#survival-life-notice")).toBeVisible();
  await expect(page.locator("#question-prompt")).toContainText(saved.prompt);
  const restored = await page.evaluate(() => ({
    subject: state.subjectId,
    mode: state.mode,
    order: state.order,
    index: state.index,
    answers: { ...state.answers },
    prompt: window.ACTIVE_QUIZ_DATA.questions[state.order[state.index]]?.prompt
  }));
  expect(restored.subject).toBe(saved.subject);
  expect(restored.mode).toBe("survival");
  expect(restored.order).toEqual(saved.order);
  expect(restored.index).toBe(saved.index);
  expect(restored.answers).toEqual(saved.answers);
  expect(restored.prompt).toBe(saved.prompt);

  const wrong = await wrongChoiceIndex(page, "survival");
  await page.locator("#options button").nth(wrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#screen-result")).toHaveClass(/active/, { timeout: 5_000 });
});

test("Time Attack countdown starts and advances while the quiz stays active", async ({ page }) => {
  await prepare(page);
  await openTrainingModes(page);
  await page.evaluate(() => startSelectedMode("timed"));
  await expect(page.locator("#screen-timed-select")).toHaveClass(/active/);
  await page.locator('[data-time-attack-subject="文法N2"]').click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect.poll(() => page.locator("#question-count").textContent()).toMatch(/\d+:\d{2}/);

  const readRemainingSeconds = async () => page.locator("#question-count").textContent().then(text => {
    const match = String(text).match(/(\d+):(\d{2})/);
    return match ? Number(match[1]) * 60 + Number(match[2]) : null;
  });
  const initialRemaining = await readRemainingSeconds();
  expect(initialRemaining).not.toBeNull();
  await page.waitForTimeout(1200);
  const laterRemaining = await readRemainingSeconds();
  expect(laterRemaining).not.toBeNull();
  expect(laterRemaining).toBeLessThan(initialRemaining);
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);

  const firstAnswer = await page.evaluate(() => {
    const question = window.ACTIVE_QUIZ_DATA.questions[state.order[state.index]];
    return question.answer;
  });
  await page.locator("#options button").nth(firstAnswer).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await page.locator("#next-btn").click();

  const saved = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.mode === "timed");
    const question = window.ACTIVE_QUIZ_DATA.questions[session.order[session.index]];
    return {
      sessionId: session.sessionId,
      subject: session.subjectId,
      subjectLabel: session.subjectLabel,
      selectedSubjects: [...new Set((session.randomAllQuestionBank || []).map(item => item._randomSubject))],
      mode: session.mode,
      order: session.order,
      index: session.index,
      answers: session.answers,
      deadline: session.timeDeadline,
      remainingMs: session.timeDeadline - Date.now(),
      prompt: question?.prompt
    };
  });
  expect(saved.subject).toBe("random-all");
  expect(saved.subjectLabel).toContain("文法N2");
  expect(saved.selectedSubjects).toEqual(["文法N2"]);
  expect(saved.mode).toBe("timed");
  expect(saved.index).toBe(1);
  expect(saved.answers).toEqual({ "0": firstAnswer });
  expect(saved.deadline).toBeGreaterThan(Date.now());
  expect(saved.prompt).toBeTruthy();

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();

  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).toContainText(saved.prompt);
  await expect(page.locator("#question-count")).toContainText(/\d+:\d{2}/);
  const restored = await page.evaluate(() => ({
    subject: state.subjectId,
    mode: state.mode,
    order: state.order,
    index: state.index,
    answers: { ...state.answers },
    deadline: state.timeDeadline,
    remainingMs: state.timeDeadline - Date.now(),
    prompt: window.ACTIVE_QUIZ_DATA.questions[state.order[state.index]]?.prompt
  }));
  expect(restored.subject).toBe(saved.subject);
  expect(restored.mode).toBe("timed");
  expect(restored.order).toEqual(saved.order);
  expect(restored.index).toBe(saved.index);
  expect(restored.answers).toEqual(saved.answers);
  expect(restored.deadline).toBe(saved.deadline);
  expect(restored.remainingMs).toBeLessThan(saved.remainingMs);
  expect(restored.remainingMs).toBeGreaterThan(0);
  expect(restored.prompt).toBe(saved.prompt);

  const resumedRemaining = await readRemainingSeconds();
  await page.waitForTimeout(1_200);
  const continuedRemaining = await readRemainingSeconds();
  expect(continuedRemaining).not.toBeNull();
  expect(continuedRemaining).toBeLessThanOrEqual(resumedRemaining);
});

test("Smart Review history opens its saved result and deletes the snapshot", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(() => {
    const bank = (window.GRAMMAR_QUIZ_DATA?.questions || []).filter(question =>
      Array.isArray(question.choices) && question.choices.length > 1 && Number.isInteger(question.answer)
    );
    if (!bank.length) throw new Error("No usable real grammar questions for Smart Review fixture");
    const question = bank[0], wrong = (question.answer + 1) % question.choices.length;
    const sessionId = "audit-smart-review-history-details-delete";
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify([{
      sessionId, subjectId: "smart-review", subjectLabel: "Smart Review", smartQuestionBank: [question],
      createdAt: "2026-12-07T08:00:00.000Z", updatedAt: "2026-12-07T08:05:00.000Z",
      completed: true, paused: false, mode: "smart", modeLabel: "Smart Review",
      order: [0], index: 1, answers: { "0": wrong }, fifties: 0, usedFifty: {}
    }]));
    return { sessionId, sentence: question.kind === "blank" ? question.prompt.replace(/（[　\s]*）/, question.choices[question.answer]) : question.prompt + question.choices[question.answer], correct: question.choices[question.answer], wrong: question.choices[wrong] };
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="view-details"]').click();
  await expect(page.locator("#screen-result")).toHaveClass(/active/);
  
  await expect(page.locator("#screen-result")).toContainText(fixture.correct);
  await expect(page.locator("#screen-result")).toContainText(fixture.wrong);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const deletable = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await deletable.locator("summary").click();
  page.once("dialog", dialog => dialog.accept());
  await deletable.locator('[data-action="delete"]').click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]").length)).toBe(0);
  await expect(page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])')).toHaveCount(0);
});

test("Smart Review unlocks, resumes its exact snapshot and keeps localized feedback", async ({ page }) => {
  await prepare(page);
  const indices = await page.evaluate(() => {
    const questions = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const seen = new Set(), selected = [];
    for (let index = 0; index < questions.length && selected.length < 3; index++) {
      const question = questions[index];
      const concept = String(question.grammarName || question.grammar || question.term || question.id);
      if (question.choices?.length === 4 && Number.isInteger(question.answer) && !seen.has(concept)) {
        seen.add(concept);
        selected.push(index);
      }
    }
    return selected;
  });
  expect(indices).toHaveLength(3);

  for (const index of [...indices, ...indices]) {
    await page.evaluate(index => {
      window.ACTIVE_QUIZ_DATA = window.GRAMMAR_QUIZ_DATA;
      window.startSession("classic", [index], 1);
    }, index);
    const wrong = await wrongChoiceIndex(page, "classic");
    await page.locator("#options button").nth(wrong).click();
    await page.locator("#next-btn").click();
    await expect(page.locator("#screen-result")).toHaveClass(/active/);
  }

  await openTrainingModes(page);
  await expect(page.locator('.mode-card[data-mode="smart"]')).toHaveAttribute("aria-disabled", "false");
  await page.evaluate(() => startSelectedMode("smart"));
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  const smart = await page.evaluate(() => ({
    count: window.ACTIVE_QUIZ_DATA?.questions?.length || 0,
    subject: JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]")
      .find(session => session.mode === "smart")?.subjectId
  }));
  expect(smart.count).toBeGreaterThan(1);
  expect(smart.subject).toBe("smart-review");

  const firstWrong = await wrongChoiceIndex(page, "smart");
  await page.locator("#options button").nth(firstWrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await page.locator("#next-btn").click();

  const saved = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.subjectId === "smart-review" && item.mode === "smart");
    const bank = session?.smartQuestionBank || [];
    const question = bank[session?.order?.[session?.index]];
    return session && {
      sessionId: session.sessionId,
      bankKeys: bank.map(item => String(item.id || item._sourceSubject + "|" + item.prompt)),
      order: session.order,
      index: session.index,
      answers: session.answers,
      prompt: question?.prompt,
      source: question?._sourceSubject,
      definition: window.localizedTranslation(question)
    };
  });
  expect(saved).toBeTruthy();
  expect(saved.bankKeys.length).toBeGreaterThan(1);
  expect(new Set(saved.bankKeys).size).toBe(saved.bankKeys.length);
  expect(saved.index).toBe(1);
  expect(saved.answers).toEqual({ "0": firstWrong });
  expect(saved.prompt).toBeTruthy();
  expect(saved.definition).toBeTruthy();

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();

  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).toContainText(saved.prompt);
  const restored = await page.evaluate(() => {
    const bank = window.ACTIVE_QUIZ_DATA?.questions || [];
    const current = bank[state.order[state.index]];
    return {
      subject: state.subjectId,
      mode: state.mode,
      bankKeys: bank.map(item => String(item.id || item._sourceSubject + "|" + item.prompt)),
      order: state.order,
      index: state.index,
      answers: { ...state.answers },
      prompt: current?.prompt,
      source: current?._sourceSubject
    };
  });
  expect(restored.subject).toBe("smart-review");
  expect(restored.mode).toBe("smart");
  expect(restored.bankKeys).toEqual(saved.bankKeys);
  expect(restored.order).toEqual(saved.order);
  expect(restored.index).toBe(saved.index);
  expect(restored.answers).toEqual(saved.answers);
  expect(restored.source).toBe(saved.source);
  expect(restored.prompt).toBe(saved.prompt);

  const secondWrong = await wrongChoiceIndex(page, "smart");
  await page.locator("#options button").nth(secondWrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(saved.definition);
});

test("changing language during a session updates quiz controls without restarting", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    window.ACTIVE_QUIZ_DATA = window.GRAMMAR_QUIZ_DATA;
    window.startSession("classic", [0, 1], 2);
  });
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).not.toBeEmpty();

  const frenchPauseLabel = await page.locator("#pause-btn").textContent();
  await page.evaluate(() => window.setAppLanguage("en"));
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#pause-btn")).not.toHaveText(frenchPauseLabel);
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);

  await page.locator("#options button").first().click();
  await page.locator("#next-btn").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#pause-btn")).not.toHaveText(frenchPauseLabel);
});

test("active quiz feedback displays only the translation belonging to its source module", async ({ page }) => {
  await prepare(page);
  const cases = [
    { label: "N3", question: { id: "audit-feedback-n3", _sourceSubject: "n3-grammar", prompt: "N3の日本語問題文", promptTranslations: { fr: "Traduction de phrase N3" }, choices: ["正解", "不正解"], answer: 0, grammar: "audit" }, expected: "Traduction de phrase N3" },
    { label: "Kanji translated", question: { id: "audit-feedback-kanji-translated", _sourceSubject: "kanji", prompt: "漢字の問題文", translations: { fr: "Traduction de lecture kanji" }, explanations: { fr: "Explication kanji" }, choices: ["正解", "不正解"], answer: 0, grammar: "audit" }, expected: "Traduction de lecture kanji", explanation: "Explication kanji" },
    { label: "Kanji missing translation", question: { id: "audit-feedback-kanji-missing", _sourceSubject: "kanji", prompt: "漢字の問題文", meaning: "彼は毎朝駅まで歩いている。", example: "彼は毎朝駅まで歩いている。", choices: ["正解", "不正解"], answer: 0, grammar: "audit" }, expected: "La traduction n’est pas disponible dans cette langue.", forbidden: "彼は毎朝駅まで歩いている。" },
    { label: "Theme grammar", question: { id: "audit-feedback-theme-grammar", _sourceSubject: "theme-betsu-grammar", prompt: "テーマ別の日本語問題文", meaning: "Glose française disponible", choices: ["正解", "不正解"], answer: 0, grammar: "audit" }, expected: "La traduction n’est pas disponible dans cette langue.", forbidden: "Glose française disponible", explanation: "Glose française disponible" },
    { label: "N2 extra", question: { id: "n2-extra-audit-feedback", _sourceSubject: "grammar", prompt: "追加文法の日本語問題文", translations: { fr: "Traduction N2 supplémentaire" }, choices: ["正解", "不正解"], answer: 0, grammar: "audit" }, expected: "Traduction N2 supplémentaire" }
  ];

  for (const item of cases) {
    await page.evaluate(question => {
      window.ACTIVE_QUIZ_DATA = { questions: [question] };
      window.startSession("classic", [0], 1);
    }, item.question);
    await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
    await page.locator("#options button").nth(1).click();
    await expect(page.locator("#feedback")).toBeVisible();
    const displayed = (await page.locator("#feedback .feedback-translation").textContent()).trim();
    expect(displayed, item.label + " feedback translation").toBe(item.expected);
    if (item.forbidden) expect(displayed, item.label + " must not leak unrelated text").not.toContain(item.forbidden);
    if (item.explanation) await expect(page.locator("#feedback .feedback-explanation")).toContainText(item.explanation);
  }
});

test("N3 answer feedback renders its sentence and grammar sections without contextual why", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-n3-open").click();
  await expect(page.locator("#screen-n3-world")).toHaveClass(/active/);
  for (const block of await page.locator("[data-n3-block]").all()) await block.click();
  await page.locator("#n3-start-test").click();
  await expect(page.locator("#screen-n3-quiz")).toHaveClass(/active/);

  await page.locator("#n3-question-choices button").first().click();
  const feedback = page.locator("#n3-question-feedback");
  await expect(feedback).toBeVisible();
  await expect(feedback.locator(".n3-feedback-section")).toHaveCount(3);
  await expect(feedback.locator(".n3-feedback-section p")).toHaveCount(3);
  for (const paragraph of await feedback.locator(".n3-feedback-section p").all()) {
    await expect(paragraph).not.toBeEmpty();
  }
  await expect(page.locator("#n3-question-next")).toBeEnabled();
});

test("Vocabulary session answers show the localized definition in feedback", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-vocabulary").click();
  await expect(page.locator("#screen-vocabulary")).toHaveClass(/active/);
  await page.locator('[data-vocab-day="1-1"]').click();
  await expect(page.locator("#vocab-start")).toBeEnabled();
  await page.locator("#vocab-start").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).not.toBeEmpty();

  const expectedDefinition = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.mode === "classic");
    const question = window.ACTIVE_QUIZ_DATA.questions[session.order[session.index]];
    return window.localizedTranslation(question);
  });
  expect(expectedDefinition).toBeTruthy();
  await page.locator("#options button").first().click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(expectedDefinition);
});

test("Vocabulary saved sessions resume the exact question and localized definition", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-vocabulary").click();
  await page.locator('[data-vocab-day="1-1"]').click();
  await page.locator("#vocab-start").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);

  const firstWrong = await wrongChoiceIndex(page, "classic");
  await page.locator("#options button").nth(firstWrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await page.locator("#next-btn").click();

  const saved = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.subjectId === "vocabulary");
    const question = window.VOCABULARY_QUIZ_DATA.questions[session.order[session.index]];
    return {
      sessionId: session.sessionId,
      category: session.vocabularyCategory,
      order: session.order,
      index: session.index,
      answers: session.answers,
      questionId: question.id,
      prompt: question.prompt,
      definition: window.localizedTranslation(question)
    };
  });
  expect(saved.category).toBeTruthy();
  expect(saved.index).toBe(1);
  expect(saved.answers).toEqual({ "0": firstWrong });
  expect(saved.questionId).toBeTruthy();
  expect(saved.definition).toBeTruthy();

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + saved.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();

  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).toContainText(saved.prompt);
  await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", saved.questionId);
  const restored = await page.evaluate(() => ({
    category: window.ACTIVE_VOCABULARY_CATEGORY,
    answers: { ...state.answers },
    questionId: window.ACTIVE_QUIZ_DATA.questions[state.order[state.index]].id
  }));
  expect(restored.category).toBe(saved.category);
  expect(restored.answers).toEqual(saved.answers);
  expect(restored.questionId).toBe(saved.questionId);

  const secondWrong = await wrongChoiceIndex(page, "classic");
  await page.locator("#options button").nth(secondWrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(saved.definition);
});

test("Theme-betsu vocabulary feedback displays the French definition of the active word", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    const words = new Set(["始める", "心配する", "それでも", "親"]);
    const fixture = window.THEME_BETSU_DATA.vocabulary.filter(row => words.has(row[1]) && row[0] === 1);
    if (fixture.length !== 4) throw new Error("The four deterministic Theme-betsu vocabulary fixtures are required");
    window.THEME_BETSU_DATA.vocabulary = fixture;
  });
  await openTests(page);

  await page.locator("#dashboard-theme-betsu").click();
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await page.locator('[data-theme-cat="vocab"]').click();
  await page.locator('[data-theme-ch="all"]').click();
  await page.locator("#theme-selection-start").click();
  await expect(page.locator("#theme-practice-panel")).toBeVisible();

  const question = await page.evaluate(() => {
    const session = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]")
      .find(item => item.subjectId === "theme-betsu-vocab");
    return session?.themeQuestionBank?.[0] || null;
  });
  expect(question?.term).toBeTruthy();
  expect(question?.meaning).toBeTruthy();
  expect(Number.isInteger(question?.answer)).toBe(true);

  const wrong = question.answer === 0 ? 1 : 0;
  await page.locator('#theme-answer-area [data-theme-option="' + wrong + '"]').click();
  await expect(page.locator("#theme-feedback")).toBeVisible();
  await expect(page.locator("#theme-feedback .theme-vocabulary-definition")).toHaveText(question.meaning);
  await expect(page.locator("#theme-feedback .theme-sentence-translation")).toHaveCount(0);
});

test("Theme-betsu vocabulary history opens its result and removes the linked records", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(() => {
    const row = window.THEME_BETSU_DATA.vocabulary.find(item => item[0] === 1 && item[1] === "始める");
    if (!row) throw new Error("Deterministic Theme-betsu vocabulary row is required");
    const sessionId = "audit-theme-vocab-history-details-delete";
    const question = {
      id: "audit-theme-vocab-history-question", term: row[1], meaning: row[2],
      prompt: "試験が近いので、今日から毎日漢字の勉強を（　）ことにした。",
      choices: ["心配する", "始める", "それでも", "親"], answer: 1,
      kind: "blank", _sourceSubject: "theme-betsu-vocab"
    };
    const ok = window.themeBetsuBridge.save({
      sessionId, createdAt: "2026-12-07T08:00:00.000Z", updatedAt: "2026-12-07T08:05:00.000Z",
      category: "vocab", chapter: 1, questions: [question], answers: { "0": 0 }, completed: true
    });
    if (!ok) throw new Error("Could not save Theme-betsu vocabulary history fixture");
    return { sessionId, prompt: question.prompt, correct: question.choices[1], wrong: question.choices[0] };
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="view-details"]').click();
  await expect(page.locator("#screen-result")).toHaveClass(/active/);
  
  await expect(page.locator("#screen-result")).toContainText(fixture.correct);
  await expect(page.locator("#screen-result")).toContainText(fixture.wrong);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const deletable = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await deletable.locator("summary").click();
  page.once("dialog", dialog => dialog.accept());
  await deletable.locator('[data-action="delete"]').click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]").some(item => item.sessionId === "audit-theme-vocab-history-details-delete"))).toBe(false);
  await expect(page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])')).toHaveCount(0);
});

test("Theme-betsu vocabulary resumes in its native interface with an explicit English fallback", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    if (!window.setAppLanguage?.("en") || window.getAppLanguage() !== "en") {
      throw new Error("Could not switch the application language to English");
    }
  });
  await page.evaluate(() => {
    const ok = window.themeBetsuBridge.save({
      sessionId: "audit-theme-vocab-history-fallback",
      createdAt: "2026-12-06T00:00:00.000Z",
      updatedAt: "2026-12-06T00:01:00.000Z",
      category: "vocab",
      chapter: 1,
      questions: [{
        id: "audit-theme-vocab-history-q1",
        term: "始める",
        meaning: "commencer",
        prompt: "試験が近いので、今日から毎日漢字の勉強を（　）ことにした。",
        choices: ["心配する", "始める", "それでも", "親"],
        answer: 1,
        kind: "blank",
        _sourceSubject: "theme-betsu-vocab"
      }],
      answers: {},
      completed: false
    });
    if (!ok) throw new Error("Could not save the Theme-betsu vocabulary fixture");
  });

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="audit-theme-vocab-history-fallback"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await expect.poll(() => page.evaluate(() => window.getAppLanguage())).toBe("en");
  await expect(page.locator("#theme-question-prompt")).toHaveText("試験が近いので、今日から毎日漢字の勉強を（　）ことにした。");

  await page.locator(".theme-option").nth(0).click();
  await expect(page.locator("#theme-feedback")).toBeVisible();
  await expect(page.locator("#theme-feedback .theme-vocabulary-definition")).toHaveText("No definition is available for this entry.");
  await expect(page.locator("#theme-feedback .theme-vocabulary-definition")).not.toContainText("commencer");
});

test("Theme-betsu kanji feedback shows the expected reading without inventing a sentence translation", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-theme-betsu").click();
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await page.locator('[data-theme-cat="kanji"]').click();
  await page.locator('[data-theme-ch="all"]').click();
  await page.locator("#theme-selection-start").click();
  await expect(page.locator("#theme-practice-panel")).toBeVisible();

  const fixture = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = sessions.find(item => item.subjectId === "theme-betsu-kanji");
    const question = session?.themeQuestionBank?.[0];
    const answer = question?.choices?.[question.answer];
    if (!answer) throw new Error("Could not resolve the expected reading for the first saved Theme-betsu kanji question");
    return {
      prompt: question.prompt,
      answer,
      translation: question.translation || question.translations?.fr || ""
    };
  });
  expect(fixture.prompt).toBeTruthy();
  expect(fixture.translation).toBe("");

  await page.locator("#theme-text-answer").fill(fixture.answer + "x");
  await page.locator("#theme-inline-check").click();
  await expect(page.locator("#theme-feedback")).toBeVisible();
  await expect(page.locator("#theme-feedback")).toContainText(fixture.answer);
  await expect(page.locator("#theme-feedback .theme-sentence-translation")).toHaveCount(0);
});

test("Theme-betsu kanji practice keeps all 129 A/B entries including historical pairs", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-theme-betsu").click();
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await page.locator('[data-theme-cat="kanji"]').click();
  await expect(page.locator("#theme-chapter-panel")).toBeVisible();
  await page.locator('[data-theme-ch="all"]').click();
  await page.locator('[data-theme-size="100"]').click();
  await page.locator("#theme-selection-start").click();
  await expect(page.locator("#theme-practice-panel")).toBeVisible();
  await expect(page.locator("#theme-question-type")).not.toBeEmpty();
  // The selected session length is 100; the full 129-entry inventory is asserted below from THEME_BETSU_DATA.
  await expect(page.locator("#theme-question-count")).toContainText("/ 100");

  const identity = await page.evaluate(() => {
    const rows = window.THEME_BETSU_DATA.kanji;
    const groups = Object.fromEntries(["A", "B"].map(group => [group, rows.filter(row => row[3] === group).length]));
    const pairs = ["宣伝", "景色", "小判", "様子"].map(word => ({
      word,
      groups: [...new Set(rows.filter(row => row[1] === word).map(row => row[3]))].sort()
    }));
    return { count: rows.length, groups, pairs };
  });
  expect(identity.count).toBe(129);
  expect(identity.groups.A).toBeGreaterThan(0);
  expect(identity.groups.B).toBeGreaterThan(0);
  for (const pair of identity.pairs) expect(pair.groups).toEqual(["A", "B"]);
});
test("deleting a kanji session from common history removes its dedicated record", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    const source = (window.KANJI_STUDY_DATA || [])[0];
    if (!source) throw new Error("Kanji study data is required for this regression test");
    const questionId = String(source.id || source.__studyId || "audit-kanji-delete-question");
    localStorage.setItem("kanji-study-sessions-v1", JSON.stringify([{
      id: "audit-kanji-delete-session",
      type: "focused-review",
      startedAt: "2026-12-06T00:00:00.000Z",
      updatedAt: "2026-12-06T00:01:00.000Z",
      completed: false,
      questions: [{ ...source, id: questionId }],
      answers: { "0": 1 },
      errors: [{ questionIndex: 0, wrong: "まちがい" }],
      reviewed: 1,
      total: 1
    }]));
  });

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="audit-kanji-delete-session"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await expect(card.locator('[data-action="delete"]')).toBeVisible();

  page.once("dialog", dialog => dialog.accept());
  await card.locator('[data-action="delete"]').click();

  await expect.poll(() => page.evaluate(() =>
    JSON.parse(localStorage.getItem("kanji-study-sessions-v1") || "[]")
      .some(record => record.id === "audit-kanji-delete-session")
  )).toBe(false);
  await expect(page.locator('.saved-session:has([data-id="audit-kanji-delete-session"])')).toHaveCount(0);
});


test("N2 base feedback displays the translation mapped to the active question", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-start").click();
  await expect(page.locator("#screen-n2-world")).toHaveClass(/active/);
  for (const block of await page.locator("[data-n2-block]").all()) await block.click();
  await page.locator("#n2-start-test").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);

  const readActiveN2BaseQuestion = () => page.evaluate(() => {
    const prompt = document.querySelector("#question-prompt");
    const questionId = prompt?.dataset.questionId || "";
    const translationIndex = Number(prompt?.dataset.translationIndex);
    const bank = window.ACTIVE_QUIZ_DATA?.questions || window.GRAMMAR_QUIZ_DATA?.questions || [];
    const question = (questionId && bank.find(item => String(item.id || "") === questionId))
      || bank.find(item => item.translationIndex === translationIndex);
    const translations = window.N2_QUESTION_TRANSLATIONS?.fr;
    return {
      answer: question?.answer ?? null,
      translationIndex,
      translation: translations?.[translationIndex] ?? null,
      questionId
    };
  });

  let expected = await readActiveN2BaseQuestion();
  for (let attempt = 0; expected.translationIndex < 0 && attempt < 25; attempt++) {
    expect(Number.isInteger(expected.answer), `Could not resolve active N2 question: ${JSON.stringify(expected)}`).toBe(true);
    await page.locator("#options button").nth(expected.answer).click();
    await page.locator("#next-btn").click();
    expected = await readActiveN2BaseQuestion();
  }
  expect(expected.translation, `Could not reach a base N2 question: ${JSON.stringify(expected)}`).toBeTruthy();
  expect(Number.isInteger(expected.answer)).toBe(true);

  const wrongIndex = expected.answer === 0 ? 1 : 0;
  await page.locator("#options button").nth(wrongIndex).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(expected.translation);
});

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
      const language = window.getAppLanguage?.() || "fr";
      const source = String(question._sourceSubject || "");
      let expectedTranslation = "";
      if (source === "n3" || source === "n3-grammar") {
        expectedTranslation = question.promptTranslations?.[language] || question.translations?.[language] ||
          question.translation?.[language] || (language === "fr" ? question.translation : "") || "";
      } else if (source === "kanji") {
        expectedTranslation = question.translations?.[language] || question.translation?.[language] || "";
      } else if (source === "theme-betsu-vocab" || question._randomSubject === "語彙") {
        expectedTranslation = window.localizedVocabularyDefinition(question);
      } else if (source.startsWith("theme-betsu-")) {
        expectedTranslation = question.promptTranslations?.[language] || question.sentenceTranslations?.[language] || "";
      } else if (String(question.id || "").startsWith("n2-extra-")) {
        expectedTranslation = question.translations?.[language] || "";
      } else {
        const index = Number.isInteger(question.translationIndex) ? question.translationIndex : window.ACTIVE_QUIZ_DATA.questions.indexOf(question);
        expectedTranslation = window.N2_QUESTION_TRANSLATIONS?.[language]?.[index] || "";
      }
      return { subject: question._randomSubject, answer: question.answer, expectedTranslation };
    });
    const wrongForSubject = !missedSubjects.has(current.subject);
    const choice = wrongForSubject ? (current.answer + 1) % 4 : current.answer;
    if (wrongForSubject) missedSubjects.add(current.subject);
    await page.locator('#options .option-btn[data-choice="' + choice + '"]').click();
    await expect(page.locator("#feedback")).toBeVisible();
    const actualTranslation = await page.locator("#feedback .feedback-translation").textContent();
    const unavailable = "La traduction n’est pas disponible dans cette langue.";
    expect(actualTranslation?.trim()).toBe(current.expectedTranslation || unavailable);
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
  expect(result.reviewText).toMatch(/語彙 · Semaine [0-9]+ · jour [0-9]+/);
});

test("favorites interface is hidden site-wide while question reporting remains available", async ({ page }) => {
  await prepare(page);
  await expect(page.locator("#dashboard-question-lists-btn")).toHaveCount(0);
  await expect(page.locator("#screen-question-lists")).toHaveCount(0);
  await expect(page.locator(".question-list-add-btn")).toHaveCount(0);
  await expect(page.locator("#question-list-modal")).toHaveCount(0);
  const reportButtons = page.locator(".question-report-btn");
  await expect(reportButtons).toHaveCount(4);
  for (const button of await reportButtons.all()) {
    await expect(button).toHaveAttribute("aria-label", "Signaler un problème");
  }
});


test("player card shows three compact, accessible shortcut icons and moves secondary links below the games", async ({ page }) => {
  await prepare(page);
  const ids = [
    "dashboard-progress-btn",
    "dashboard-sessions-btn",
    "dashboard-mistakes-btn"
  ];
  const buttons = page.locator("#screen-dashboard .player-card-actions .profile-detail-btn");
  await expect(buttons).toHaveCount(3);
  await expect(page.locator("#dashboard-question-lists-btn")).toHaveCount(0);
  for (const id of ids) {
    const button = page.locator("#" + id);
    await expect(button).toBeVisible();
    const iconWrapper = button.locator(".player-shortcut-icon");
    await expect(iconWrapper).toBeVisible();
    await expect(iconWrapper).toHaveAttribute("aria-hidden", "true");
    const expectedPosition = id === "dashboard-progress-btn" ? "-144px -37px" : id === "dashboard-sessions-btn" ? "-110px -38px" : "-75px -35px";
    const iconStyle = await iconWrapper.evaluate(node => {
      const style = getComputedStyle(node);
      const rect = node.getBoundingClientRect();
      return { backgroundImage: style.backgroundImage, backgroundSize: style.backgroundSize, backgroundPosition: style.backgroundPosition, width: rect.width, height: rect.height };
    });
    expect(iconStyle.backgroundImage).toContain("main-icons-transparent.png");
    expect(iconStyle.backgroundSize).toBe("183px 103px");
    expect(iconStyle.backgroundPosition).toBe(expectedPosition);
    expect(iconStyle.width).toBe(32);
    expect(iconStyle.height).toBe(32);
    await expect(iconWrapper.locator("img")).toHaveCSS("display", "none");
    await expect(iconWrapper.locator(".important-icon")).toHaveCSS("display", "none");
    await expect(button.locator(".player-shortcut-label")).not.toBeEmpty();
    await expect(button).toHaveAccessibleName(/.+/);
  }
  await page.locator("#screen-dashboard .course-switcher [data-course='2']").click();
  await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
  const secondCourseIds = ["chuukyu2-dashboard-progress-btn", "chuukyu2-dashboard-sessions-btn", "chuukyu2-dashboard-mistakes-btn"];
  const secondCoursePositions = ["-144px -37px", "-110px -38px", "-75px -35px"];
  const secondCourseButtons = page.locator("#screen-dashboard-chuukyu2 .player-card-actions .profile-detail-btn");
  await expect(secondCourseButtons).toHaveCount(3);
  for (let index = 0; index < secondCourseIds.length; index += 1) {
    const button = page.locator("#" + secondCourseIds[index]);
    await expect(button).toBeVisible();
    const icon = button.locator(".player-shortcut-icon");
    const style = await icon.evaluate(node => {
      const computed = getComputedStyle(node);
      return { image: computed.backgroundImage, size: computed.backgroundSize, position: computed.backgroundPosition };
    });
    expect(style.image).toContain("main-icons-transparent.png");
    expect(style.size).toBe("183px 103px");
    expect(style.position).toBe(secondCoursePositions[index]);
    await expect(icon.locator("img")).toHaveCSS("display", "none");
  }
  await page.locator("#screen-dashboard-chuukyu2 .course-switcher [data-course='1']").click();
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);

  const bottomNav = page.locator("#mobile-nav");
  await expect(bottomNav.locator('button[data-screen="dashboard"]')).toHaveCount(0);
  await expect(bottomNav.locator('button[data-screen="sessions"]')).toHaveCount(0);
  await expect(bottomNav.locator('button[data-screen="tests"]')).toBeVisible();
  await expect(bottomNav.locator("#mobile-nav-progress-label")).toHaveText("Stats");
  await expect(bottomNav.locator("button[data-screen=\"mistakes\"]")).toHaveCount(0);
  await expect(bottomNav.locator("button")).toHaveCount(3);

  await expect(page.locator("#dashboard-profile-btn")).toHaveCount(0);
  await expect(page.locator("#dashboard-countdown-btn")).toHaveCount(0);
  await expect(page.locator(".dashboard-quick-links")).toHaveCount(0);


  const title = page.locator("#dashboard-honorary-title");
  await expect(title).toBeVisible();
  const titleSpacing = await title.evaluate(node => ({
    paddingLeft: parseFloat(getComputedStyle(node).paddingLeft),
    paddingRight: parseFloat(getComputedStyle(node).paddingRight),
    starLeft: getComputedStyle(node, "::before").left
  }));
  expect(titleSpacing.paddingLeft).toBeGreaterThan(titleSpacing.paddingRight);
  expect(titleSpacing.starLeft).not.toBe("auto");

  await page.setViewportSize({ width: 1280, height: 900 });
  const desktopLayout = await buttons.first().evaluate(node => {
    const parent = node.closest(".player-card-actions");
    const rect = parent.getBoundingClientRect();
    const childRects = [...parent.children].map(child => child.getBoundingClientRect());
    return {
      columns: getComputedStyle(parent).gridTemplateColumns.split(" ").length,
      width: rect.width,
      allInside: childRects.every(child => child.left >= rect.left && child.right <= rect.right)
    };
  });
  expect(desktopLayout.columns).toBe(3);
  expect(desktopLayout.width).toBeGreaterThanOrEqual(140);
  expect(desktopLayout.allInside).toBe(true);

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileLayout = await buttons.first().evaluate(node => {
    const parent = node.closest(".player-card-actions");
    const rect = parent.getBoundingClientRect();
    const childRects = [...parent.children].map(child => child.getBoundingClientRect());
    return {
      columns: getComputedStyle(parent).gridTemplateColumns.split(" ").length,
      width: rect.width,
      allInside: childRects.every(child => child.left >= rect.left && child.right <= rect.right)
    };
  });
  expect(mobileLayout.columns).toBe(3);
  expect(mobileLayout.width).toBeGreaterThan(300);
  expect(mobileLayout.allInside).toBe(true);

  for (const id of ids) {
    const button = page.locator("#" + id);
    const iconSize = await button.locator(".player-shortcut-icon").evaluate(node => {
      const icon = node.getBoundingClientRect();
      const style = getComputedStyle(node);
      return {
        width: icon.width,
        height: icon.height,
        centeredX: Math.abs((icon.left + icon.right) / 2 - (node.parentElement.getBoundingClientRect().left + node.parentElement.getBoundingClientRect().right) / 2),
        centeredY: Math.abs((icon.top + icon.bottom) / 2 - (node.parentElement.getBoundingClientRect().top + node.parentElement.getBoundingClientRect().bottom) / 2),
        backgroundImage: style.backgroundImage
      };
    });
    expect(iconSize.width).toBe(32);
    expect(iconSize.height).toBe(32);
    expect(iconSize.centeredX).toBeLessThan(1);
    expect(iconSize.centeredY).toBeLessThan(1);
    expect(iconSize.backgroundImage).toContain("main-icons-transparent.png");
  }
});


async function assertThemeBetsuHistoryDetailsAndDelete(page, category) {
  await prepare(page);
  const fixture = await page.evaluate(category => {
    const sessionId = "audit-theme-" + category + "-history-details-delete";
    const isKanji = category === "kanji";
    const question = isKanji ? {
      id: "audit-theme-kanji-history-q1",
      prompt: "漢字の読みを答えてください：景色",
      choices: ["けしき", "けいしょく", "けしょく", "けいしき"],
      answer: 0,
      kind: "kanji",
      kanji: "景色",
      meaning: "",
      ch: 2,
      _sourceSubject: "theme-betsu-kanji"
    } : {
      id: "audit-theme-grammar-history-q1",
      prompt: "彼に限って、そんなことは（　）。",
      choices: ["するはずがない", "することにした", "したばかりだ", "するところだ"],
      answer: 0,
      kind: "blank",
      grammarName: "〜に限って",
      meaning: "Glose grammaticale de la question enregistrée",
      ch: 2,
      _sourceSubject: "theme-betsu-grammar"
    };
    const wrong = isKanji ? 1 : 1;
    const ok = window.themeBetsuBridge.save({
      sessionId,
      createdAt: "2026-12-08T08:00:00.000Z",
      updatedAt: "2026-12-08T08:05:00.000Z",
      category,
      chapter: 2,
      questions: [question],
      answers: { "0": wrong },
      completed: true
    });
    if (!ok) throw new Error("Could not save Theme-betsu " + category + " history fixture");
    const session = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]")
      .find(item => item.sessionId === sessionId);
    if (!session || session.subjectId !== "theme-betsu-" + category || session.themeQuestionBank?.[0]?.id !== question.id) {
      throw new Error("Theme-betsu " + category + " snapshot was not persisted in the common history");
    }
    return {
      sessionId,
      prompt: question.kind === "blank" ? question.prompt.replace("（　）", question.choices[question.answer]) : question.prompt,
      correct: question.choices[question.answer],
      wrong: question.choices[wrong],
      subjectId: session.subjectId
    };
  }, category);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="view-details"]').click();
  await expect(page.locator("#screen-result")).toHaveClass(/active/);
  await expect(page.locator("#screen-result")).toContainText(fixture.prompt);
  await expect(page.locator("#screen-result")).toContainText(fixture.correct);
  await expect(page.locator("#screen-result")).toContainText(fixture.wrong);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const deletable = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(deletable).toBeVisible();
  await deletable.locator("summary").click();
  page.once("dialog", dialog => dialog.accept());
  await deletable.locator('[data-action="delete"]').click();
  await expect.poll(() => page.evaluate(id =>
    JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]").some(item => item.sessionId === id),
  fixture.sessionId)).toBe(false);
  await expect(page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])')).toHaveCount(0);
}

test("Theme-betsu grammar history opens the exact saved result and deletes the common session", async ({ page }) => {
  await assertThemeBetsuHistoryDetailsAndDelete(page, "grammar");
});

test("Theme-betsu kanji history opens the exact saved result and deletes the common session", async ({ page }) => {
  await assertThemeBetsuHistoryDetailsAndDelete(page, "kanji");
});

test("N2 extra grammar history opens the exact additional question and deletes its session", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(() => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const index = bank.findIndex(question => String(question.id || "").startsWith("n2-extra-") &&
      Array.isArray(question.choices) && question.choices.length > 1 && Number.isInteger(question.answer));
    if (index < 0) throw new Error("N2 extra bank has no usable question");
    const question = bank[index], wrong = (question.answer + 1) % question.choices.length;
    const sessionId = "audit-n2-extra-history-details-delete";
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify([{
      sessionId, subjectId: "grammar-n2", subjectLabel: "文法 N2",
      createdAt: "2026-12-07T08:00:00.000Z", updatedAt: "2026-12-07T08:05:00.000Z",
      completed: true, paused: false, mode: "classic", modeLabel: "Classique",
      order: [index], index: 1, answers: { "0": wrong }, fifties: 0, usedFifty: {}
    }]));
    return { sessionId, sentence: question.kind === "blank" ? question.prompt.replace(/（[　\s]*）/, question.choices[question.answer]) : question.prompt + question.choices[question.answer], correct: question.choices[question.answer], wrong: question.choices[wrong] };
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="view-details"]').click();
  await expect(page.locator("#screen-result")).toHaveClass(/active/);
  await expect(page.locator("#screen-result")).toContainText(fixture.sentence);
  await expect(page.locator("#screen-result")).toContainText(fixture.correct);
  await expect(page.locator("#screen-result")).toContainText(fixture.wrong);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const deletable = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await deletable.locator("summary").click();
  page.once("dialog", dialog => dialog.accept());
  await deletable.locator('[data-action="delete"]').click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]").length)).toBe(0);
  await expect(page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])')).toHaveCount(0);
});

test("Survival and Time Attack history open their real question results and delete the saved sessions", async ({ page }) => {
  await prepare(page);
  const fixtures = await page.evaluate(() => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const index = bank.findIndex(question => Array.isArray(question.choices) && question.choices.length > 1 && Number.isInteger(question.answer));
    if (index < 0) throw new Error("No usable N2 question for special-mode history fixtures");
    const question = bank[index], wrong = (question.answer + 1) % question.choices.length;
    const now = Date.now();
    const sessions = ["survival", "timed"].map(mode => ({
      sessionId: "audit-" + mode + "-history-details-delete",
      subjectId: "grammar-n2", subjectLabel: "文法 N2",
      createdAt: new Date(now).toISOString(), updatedAt: new Date(now).toISOString(),
      completed: true, paused: false, mode, modeLabel: mode === "timed" ? "Time Attack" : "Survival",
      order: [index], index: 1, answers: { "0": wrong }, fifties: 0, usedFifty: {},
      ...(mode === "timed" ? { timeDeadline: now + 60_000 } : {})
    }));
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify(sessions));
    return {
      sessions: sessions.map(session => ({ sessionId: session.sessionId, mode: session.mode })),
      sentence: question.kind === "blank" ? question.prompt.replace(/（[　\s]*）/, question.choices[question.answer]) : question.prompt + question.choices[question.answer], correct: question.choices[question.answer], wrong: question.choices[wrong]
    };
  });

  for (const session of fixtures.sessions) {
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
    await page.locator("#dashboard-sessions-btn").click();
    const card = page.locator('.saved-session:has([data-id="' + session.sessionId + '"])');
    await expect(card).toBeVisible();
    await card.locator("summary").click();
    await card.locator('[data-action="view-details"]').click();
    await expect(page.locator("#screen-result")).toHaveClass(/active/);
    await expect(page.locator("#screen-result")).toContainText(fixtures.sentence);
    await expect(page.locator("#screen-result")).toContainText(fixtures.correct);
    await expect(page.locator("#screen-result")).toContainText(fixtures.wrong);

    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
    await page.locator("#dashboard-sessions-btn").click();
    const deletable = page.locator('.saved-session:has([data-id="' + session.sessionId + '"])');
    await deletable.locator("summary").click();
    page.once("dialog", dialog => dialog.accept());
    await deletable.locator('[data-action="delete"]').click();
    await expect.poll(() => page.evaluate(id =>
      JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]").some(item => item.sessionId === id),
    session.sessionId)).toBe(false);
  }
});


test("N2 extra grammar feedback resolves a real additional-bank question", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(() => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const question = bank.find(item =>
      String(item.id || "").startsWith("n2-extra-") &&
      Array.isArray(item.choices) && item.choices.length > 1 &&
      Number.isInteger(item.answer) && typeof window.localizedTranslation === "function" &&
      Boolean(window.localizedTranslation(item))
    );
    if (!question) throw new Error("No real N2 extra question with a French translation is available");
    const wrong = (question.answer + 1) % question.choices.length;
    window.ACTIVE_QUIZ_DATA = { questions: [question] };
    window.startSession("classic", [0], 1);
    return {
      id: String(question.id),
      prompt: question.prompt,
      expected: window.localizedTranslation(question),
      wrong
    };
  });

  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", fixture.id);
  await expect(page.locator("#question-prompt")).toContainText(fixture.prompt);
  await page.locator("#options button").nth(fixture.wrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.expected);
});

test("Theme-betsu kanji session resumes in its native interface with its exact saved bank", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(() => {
    const sessionId = "audit-theme-kanji-resume-common-history";
    const questions = [{
      id: "audit-theme-kanji-resume-q1",
      prompt: "漢字の読みを答えてください：景色",
      choices: ["けしき", "けいしょく", "けしょく", "けいしき"],
      answer: 0,
      kind: "kanji",
      kanji: "景色",
      meaning: "",
      ch: 2,
      _sourceSubject: "theme-betsu-kanji"
    }];
    const ok = window.themeBetsuBridge.save({
      sessionId,
      createdAt: "2026-12-08T09:00:00.000Z",
      updatedAt: "2026-12-08T09:01:00.000Z",
      category: "kanji",
      chapter: 2,
      questions,
      answers: {},
      completed: false
    });
    const session = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]")
      .find(item => item.sessionId === sessionId);
    if (!ok || !session || session.subjectId !== "theme-betsu-kanji") {
      throw new Error("Theme-betsu kanji session was not persisted in common history");
    }
    return { sessionId, questionId: questions[0].id, prompt: questions[0].prompt };
  });

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();

  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await expect(page.locator("#theme-question-prompt")).toHaveText(fixture.prompt);
  await expect(page.locator("#theme-text-answer")).toBeVisible();
  const restored = await page.evaluate(() => ({
    category: window.ThemeBetsu ? document.querySelector("#theme-question-type")?.textContent : "",
    questionId: window.ACTIVE_QUIZ_DATA?.questions?.[0]?.id || null,
    session: JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]").find(item => item.sessionId === "audit-theme-kanji-resume-common-history")
  }));
  expect(restored.session.subjectId).toBe("theme-betsu-kanji");
  expect(restored.session.themeQuestionBank[0].id).toBe(fixture.questionId);
  await page.locator("#theme-text-answer").fill("けしき");
  await page.locator("#theme-inline-check").click();
  await expect(page.locator("#theme-feedback")).toBeVisible();
});


test("N3 generated and manual questions keep their own French sentence translations in feedback", async ({ page }) => {
  await prepare(page);
  const fixtures = await page.evaluate(() => {
    const data = window.N3_QUIZ_DATA;
    if (!data || !Array.isArray(data.questions) || !window.N3Study || !window.studyQuestionSelection) {
      throw new Error("N3 question bank and selection API are required");
    }
    const generatedSource = data.questions.find(question =>
      question.source === "new" && question.promptTranslations?.fr &&
      Array.isArray(question.choices) && question.choices.length > 1 &&
      Number.isInteger(question.answer)
    );
    const manualSource = data.questions.find(question =>
      question.source === "manual" && question.promptTranslations?.fr &&
      Array.isArray(question.choices) && question.choices.length > 1 &&
      Number.isInteger(question.answer)
    );
    if (!generatedSource || !manualSource) {
      throw new Error("Both translated generated and manual N3 fixtures are required");
    }
    const generated = { ...generatedSource, block: "1", blocks: ["1"] };
    const manual = { ...manualSource, block: "1", blocks: ["1"] };
    const pool = [generated, manual, ...Array.from({ length: 23 }, (_, index) => ({
      ...manual,
      id: String(manual.id) + "-audit-pool-" + index
    }))];
    data.questions.splice(0, data.questions.length, ...pool);
    window.studyQuestionSelection.selectQuestions = questions => {
      window.__n3AuditSelected = questions.slice(0, 2);
      return questions.slice(0, 2);
    };
    window.N3Study.toggleBlock("1");
    window.N3Study.startSession();
    return {
      questions: [generated, manual].map(question => ({
        id: question.id,
        source: question.source,
        prompt: question.prompt,
        translation: question.promptTranslations.fr
      }))
    };
  });

  await expect(page.locator("#screen-n3-quiz")).toHaveClass(/active/);
  for (let index = 0; index < fixtures.questions.length; index++) {
    const fixture = fixtures.questions[index];
    await expect(page.locator("#n3-question-prompt")).toContainText(fixture.prompt);
    const current = await page.evaluate(index => ({
      id: window.__n3AuditSelected[index].id,
      source: window.__n3AuditSelected[index].source
    }), index);
    expect(current.id).toBe(fixture.id);
    expect(current.source).toBe(fixture.source);

    await page.locator("#n3-question-choices button").first().click();
    const feedback = page.locator("#n3-question-feedback");
    await expect(feedback).toBeVisible();
    await expect(feedback.locator(".n3-feedback-section")).toHaveCount(3);
    await expect(feedback.locator(".n3-feedback-section p").nth(0)).toHaveText(fixture.translation);
    await expect(feedback.locator(".n3-feedback-section p").nth(1)).not.toBeEmpty();

    if (index === 0) {
      await page.locator("#n3-question-next").click();
    }
  }
});


test("N2 extra grammar sessions resume the real saved question and localized feedback", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(() => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const index = bank.findIndex(question =>
      String(question.id || "").startsWith("n2-extra-") &&
      Array.isArray(question.choices) && question.choices.length > 1 &&
      Number.isInteger(question.answer) &&
      typeof window.localizedTranslation === "function" &&
      Boolean(window.localizedTranslation(question))
    );
    if (index < 0) throw new Error("No real translated N2 extra question is available for resume");
    const question = bank[index];
    const sessionId = "audit-n2-extra-resume-real-question";
    const wrong = (question.answer + 1) % question.choices.length;
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify([{
      sessionId,
      subjectId: "grammar-n2",
      subjectLabel: "文法N2",
      createdAt: "2026-12-08T09:00:00.000Z",
      updatedAt: "2026-12-08T09:01:00.000Z",
      completed: false,
      paused: false,
      mode: "classic",
      modeLabel: "Classique",
      order: [index],
      index: 0,
      answers: {},
      fifties: 0,
      usedFifty: {}
    }]));
    return {
      sessionId,
      id: String(question.id),
      prompt: question.prompt,
      translation: window.localizedTranslation(question),
      wrong
    };
  });

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();

  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", fixture.id);
  await expect(page.locator("#question-prompt")).toContainText(fixture.prompt);
  await page.locator("#options button").nth(fixture.wrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.translation);
});


test("Theme-betsu grammar feedback uses the selected question translation or its localized fallback", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-theme-betsu").click();
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await page.locator('[data-theme-cat="grammar"]').click();
  await page.locator('[data-theme-ch="all"]').click();
  await page.locator("#theme-selection-start").click();
  await expect(page.locator("#theme-practice-panel")).toBeVisible();

  const fixture = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem("shinkanzen-n2-quiz-sessions-v2") || "[]");
    const session = [...sessions].reverse().find(item => item.subjectId === "theme-betsu-grammar");
    const question = session?.themeQuestionBank?.[0];
    if (!question || !question.grammarName || !question.meaning ||
        !Array.isArray(question.choices) || question.choices.length !== 4 ||
        !Number.isInteger(question.answer) || !question._canonicalSourceId) {
      throw new Error("A persisted Theme-betsu grammar question with its canonical source identity is required");
    }
    const entry = window.THEME_BETSU_DATA?.localizedMeanings?.[question._canonicalSourceId];
    const expectedTranslation =
      entry?.translations?.en ||
      question.promptTranslations?.en ||
      question.sentenceTranslations?.en ||
      "Sentence translation is unavailable in this language.";
    return {
      prompt: question.prompt,
      grammarName: question.grammarName,
      meaning: question.meaning,
      correct: question.choices[question.answer],
      answerIndex: question.answer,
      expectedTranslation
    };
  });

  await expect(page.locator("#theme-question-prompt")).toContainText(fixture.prompt);
  await page.evaluate(() => {
    if (!window.setAppLanguage?.("en") || window.getAppLanguage() !== "en") {
      throw new Error("Could not switch the active Theme-betsu session to English");
    }
  });

  const wrong = fixture.answerIndex === 0 ? 1 : 0;
  await page.locator('#theme-answer-area [data-theme-option="' + wrong + '"]').click();
  await expect(page.locator("#theme-feedback")).toBeVisible();
  await expect(page.locator("#theme-feedback .theme-sentence-translation"))
    .toHaveText(fixture.expectedTranslation);
  await expect(page.locator("#theme-feedback")).toContainText(fixture.correct);
  await expect(page.locator("#theme-feedback .feedback-review-location"))
    .toContainText(fixture.grammarName);
  await expect(page.locator("#theme-feedback")).not.toContainText(fixture.meaning);
});
test("N2 extra grammar sessions resume with the exact English translation after reload", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(() => {
    if (!window.setAppLanguage?.("en") || window.getAppLanguage() !== "en") {
      throw new Error("Could not set the application language to English");
    }
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const index = bank.findIndex(question =>
      String(question.id || "").startsWith("n2-extra-") &&
      typeof question.translations?.en === "string" && question.translations.en.trim() &&
      Array.isArray(question.choices) && question.choices.length > 1 &&
      Number.isInteger(question.answer) &&
      typeof window.localizedTranslation === "function"
    );
    if (index < 0) throw new Error("No real N2 extra question with an English translation is available");
    const question = bank[index];
    const translation = window.localizedTranslation(question);
    if (translation !== question.translations.en) {
      throw new Error("The N2 extra translation resolver did not return the English text for the active locale");
    }
    const sessionId = "audit-n2-extra-resume-english-translation";
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify([{
      sessionId,
      subjectId: "grammar-n2",
      subjectLabel: "文法N2",
      createdAt: "2026-12-08T10:00:00.000Z",
      updatedAt: "2026-12-08T10:01:00.000Z",
      completed: false,
      paused: false,
      mode: "classic",
      modeLabel: "Classic",
      order: [index],
      index: 0,
      answers: {},
      fifties: 0,
      usedFifty: {}
    }]));
    return {
      sessionId,
      id: String(question.id),
      prompt: question.prompt,
      translation,
      wrong: (question.answer + 1) % question.choices.length
    };
  });

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await expect.poll(() => page.evaluate(() => window.getAppLanguage())).toBe("en");
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await card.locator('[data-action="resume"]').click();

  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await expect(page.locator("#question-prompt")).toHaveAttribute("data-question-id", fixture.id);
  await expect(page.locator("#question-prompt")).toContainText(fixture.prompt);
  await page.locator("#options button").nth(fixture.wrong).click();
  await expect(page.locator("#feedback")).toBeVisible();
  await expect(page.locator("#feedback .feedback-translation")).toHaveText(fixture.translation);
  await expect(page.locator("#feedback .feedback-translation")).not.toContainText("Traduction indisponible");
});

test("quiz feedback and next-question actions remain readable and in document flow on desktop and mobile", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-start").click();
  for (const block of await page.locator("[data-n2-block]").all()) await block.click();
  await page.locator("#n2-start-test").click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  await page.locator("#options button").first().click();
  await expect(page.locator("#feedback")).toBeVisible();

  for (const viewport of [
    { width: 1366, height: 900, name: "desktop" },
    { width: 390, height: 844, name: "mobile" }
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    const n2 = await page.evaluate(() => {
      const actions = document.querySelector("#screen-quiz .question-actions");
      const next = document.querySelector("#next-btn");
      const feedback = document.querySelector("#feedback");
      return {
        actionsPosition: getComputedStyle(actions).position,
        actionsBackground: getComputedStyle(actions).backgroundColor,
        actionsImage: getComputedStyle(actions).backgroundImage,
        nextPosition: getComputedStyle(next).position,
        nextBackground: getComputedStyle(next).backgroundColor,
        feedbackBackground: getComputedStyle(feedback).backgroundColor,
        feedbackColor: getComputedStyle(feedback).color
      };
    });
    expect(n2.actionsPosition, viewport.name + " N2 action bar must remain sticky without a painted footer").toBe(viewport.name === "mobile" ? "sticky" : "static");
    expect(n2.actionsImage, viewport.name + " N2 action bar background must be a valid computed value").toBeTruthy();
    expect(n2.nextPosition, viewport.name + " N2 next button must remain reachable").toBe(viewport.name === "mobile" ? "fixed" : "static");
    expect(n2.feedbackColor).not.toBe("rgba(0, 0, 0, 0)");
    await page.screenshot({ path: `artifacts/site-audit/quiz-n2-feedback-${viewport.name}.png`, fullPage: true, animations: "disabled" });
  }
});

test("N3 answer feedback and question action remain readable on mobile", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-n3-open").click();
  for (const block of await page.locator("[data-n3-block]").all()) await block.click();
  await page.locator("#n3-start-test").click();
  await expect(page.locator("#screen-n3-quiz")).toHaveClass(/active/);
  await page.locator("#n3-question-choices button").first().click();
  const feedback = page.locator("#n3-question-feedback");
  await expect(feedback).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  const result = await page.evaluate(() => ({
    actionPosition: getComputedStyle(document.querySelector(".n3-question-actions")).position,
    actionBackgroundImage: getComputedStyle(document.querySelector(".n3-question-actions")).backgroundImage,
    feedbackBackground: getComputedStyle(document.querySelector("#n3-question-feedback")).backgroundColor,
    feedbackColor: getComputedStyle(document.querySelector("#n3-question-feedback")).color,
    nextPosition: getComputedStyle(document.querySelector("#n3-question-next")).position
  }));
  expect(result.actionPosition).toBe("sticky");
  // The default theme may use a soft gradient behind the sticky action area.
  expect(result.nextPosition).toBe("static");
  expect(result.feedbackColor).not.toBe("rgba(0, 0, 0, 0)");
  await page.screenshot({ path: "artifacts/site-audit/quiz-n3-feedback-mobile.png", fullPage: true, animations: "disabled" });
});


test("saved-session cards and accordions remain accessible", async ({ page }) => {
  await prepare(page);
  const fixture = await page.evaluate(() => {
    const bank = window.GRAMMAR_QUIZ_DATA?.questions || [];
    const index = bank.findIndex(question => Array.isArray(question.choices) && question.choices.length > 1 && Number.isInteger(question.answer));
    if (index < 0) throw new Error("No real grammar question is available for the saved-session fixture");
    const sessionId = "audit-saved-session-accessibility";
    localStorage.setItem("shinkanzen-n2-quiz-sessions-v2", JSON.stringify([{
      sessionId, subjectId: "grammar-n2", subjectLabel: "文法N2",
      createdAt: "2026-12-08T10:00:00.000Z", updatedAt: "2026-12-08T10:01:00.000Z",
      completed: false, paused: false, mode: "classic", modeLabel: "Classic",
      order: [index], index: 0, answers: {}, fifties: 0, usedFifty: {}
    }]));
    return { sessionId };
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator("#dashboard-sessions-btn").click();
  const card = page.locator('.saved-session:has([data-id="' + fixture.sessionId + '"])');
  await expect(card).toBeVisible();
  await card.locator("summary").click();
  await expect(card.locator("summary")).toBeVisible();
});

test("Theme-betsu chapter labels stay Japanese", async ({ page }) => {
  await prepare(page);
  await openTests(page);


  await page.locator("#dashboard-theme-betsu").click();
  await expect(page.locator("#screen-theme-betsu")).toHaveClass(/active/);
  await page.locator('[data-theme-cat="vocab"]').click();
  await expect(page.locator("#theme-chapter-grid .theme-chapter-card").nth(1)).toContainText("第1課");
  await expect(page.locator("#theme-chapter-grid .theme-chapter-card").nth(2)).toContainText("第2課");

  await page.evaluate(() => {
    const host = document.querySelector("#kanji-range-grid");
    host.innerHTML = '<button class="kanji-range-option"><strong>Step 1</strong><small>11 mots</small><em>＋ Sélectionner</em></button>';
    document.querySelector("#screen-theme-betsu").classList.remove("active");
    document.querySelector("#screen-kanji-study").classList.add("active");
  });
  const kanjiOption = page.locator("#kanji-range-grid .kanji-range-option");
  await expect(kanjiOption).toBeVisible();
  await expect(kanjiOption.locator("strong")).not.toBeEmpty();
});


test("N3 chapter selection remains readable in the default theme", async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
    document.querySelector("#screen-n3-world").classList.add("active");
  });
  const heading = await page.locator("#screen-n3-world .n3-selection-heading h2").textContent();
  expect(heading?.trim()).not.toBe("");
  const cardText = await page.locator("#screen-n3-world .n3-chapter-card").first().locator("strong").textContent();
  expect(cardText?.trim()).not.toBe("");
});


test("arcade mini-games use all five real subject pools and keep a compact readable two-column layout", async ({ page }) => {
  await prepare(page);
  const poolCounts = await page.evaluate(() => {
    const questions = window.randomAllQuiz?.collectQuestions?.() || [];
    return window.randomAllQuiz?.subjectCounts?.(questions) || {};
  });
  for (const subject of ["文法N2", "文法N3", "語彙", "テーマ別", "漢字"]) {
    expect(poolCounts[subject], subject + " must have a real question pool").toBeGreaterThanOrEqual(10);
  }

  const copy = await page.locator("#screen-dashboard .game-zone.arcade-zone").evaluate(el => ({
    lead: el.querySelector('[data-onboarding="gameLead"]')?.textContent,
    boss: el.querySelector('[data-onboarding="bossDesc"]')?.textContent
  }));
  expect(copy.lead).toBe("Gagne beaucoup d'XP et monte de niveau facilement.");
  for (const label of ["文法N2", "文法N3", "テーマ別", "語彙", "漢字"]) expect(copy.boss).toContain(label);

  await page.locator('#screen-dashboard .game-card[data-mode="boss"]').click();
  await expect(page.locator("#mini-game-dialog")).toBeVisible();
  await expect(page.locator("#mini-game-dialog-description")).toContainText("grammaire N2 et N3");
  await page.locator("#mini-game-dialog-start").click();
  const bossSubjects = await page.evaluate(() =>
    [...new Set((window.ACTIVE_QUIZ_DATA?.questions || []).map(question => question._randomSubject))]
  );
  for (const subject of ["文法N2", "文法N3", "語彙", "テーマ別", "漢字"]) expect(bossSubjects).toContain(subject);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/, { timeout: 20_000 });
  await page.locator('#screen-dashboard .game-card[data-mode="timed"]').click();
  await page.locator("#mini-game-dialog-start").click();
  await expect(page.locator("#screen-timed-select")).toHaveClass(/active/);
  await expect(page.locator("#time-attack-subject-grid [data-time-attack-subject]")).toHaveCount(6);
  for (const subject of ["all", "文法N2", "文法N3", "テーマ別", "語彙", "漢字"]) {
    const button = page.locator('#time-attack-subject-grid [data-time-attack-subject="' + subject + '"]');
    await expect(button).toBeVisible();
  }
  await page.locator('#time-attack-subject-grid [data-time-attack-subject="文法N3"]').click();
  await expect(page.locator("#screen-quiz")).toHaveClass(/active/);
  const timedQuestions = await page.evaluate(() => window.ACTIVE_QUIZ_DATA?.questions || []);
  expect(timedQuestions).toHaveLength(10);
  expect(timedQuestions.every(question => question._randomSubject === "文法N3")).toBe(true);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => {
    document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
    document.querySelector("#screen-dashboard").classList.add("active");
    document.body.removeAttribute("data-theme");
  });
  const arcade = await page.locator("#screen-dashboard .game-grid.arcade-grid").evaluate(el => {
    const card = el.querySelector(".arcade-smart");
    const backgroundImage = getComputedStyle(card).backgroundImage;
    const textColor = getComputedStyle(card.querySelector("strong")).color;
    const rgb = value => value.match(/[\d.]+/g).slice(0, 3).map(Number);
    const luminance = color => {
      const channels = rgb(color).map(value => {
        const channel = value / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };
    const stops = [...backgroundImage.matchAll(/rgb\(([^)]+)\)/g)].map(match => match[0]);
    const textLuminance = luminance(textColor);
    const contrast = stops.map(stop => {
      const backgroundLuminance = luminance(stop);
      return (Math.max(textLuminance, backgroundLuminance) + 0.05) /
        (Math.min(textLuminance, backgroundLuminance) + 0.05);
    });
    return {
      columns: getComputedStyle(el).gridTemplateColumns,
      backgroundImage,
      minimumTextContrast: contrast.length ? Math.min(...contrast) : 0
    };
  });
  expect(arcade.columns.trim().split(/\s+/)).toHaveLength(2);
  expect(arcade.backgroundImage).toContain("linear-gradient");
  expect(arcade.minimumTextContrast).toBeGreaterThanOrEqual(4.5);
});

test("all 348 New Gen expressions render individually without neighboring sprite fragments", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const report = await page.evaluate(async () => {
    const runtime = window.NewGenAvatarRuntime;
    await runtime.load();
    const results = [];
    for (const entry of runtime.getEntries()) {
      const host = document.createElement("div");
      host.style.cssText = "position:fixed;left:-10000px;top:0;width:140px;height:180px";
      document.body.appendChild(host);
      runtime.renderInto(host, entry.id, { eager: true });
      const canvas = host.querySelector("canvas");
      for (const expression of entry.expressions) {
        runtime.setExpression(host, expression.id);
        if (canvas.dataset.newGenAvatarReadyExpression !== expression.id) {
          await new Promise((resolve, reject) => {
            const observer = new MutationObserver(() => {
              if (canvas.dataset.newGenAvatarReadyExpression === expression.id) {
                observer.disconnect();clearTimeout(timer);resolve();
              }
            });
            observer.observe(canvas, { attributes: true, attributeFilter: ["data-new-gen-avatar-ready-expression"] });
            const timer = setTimeout(() => { observer.disconnect();reject(new Error("Timed out: " + entry.key + "/" + expression.id)); }, 10000);
          });
        }
        const pixels = canvas.getContext("2d").getImageData(0,0,canvas.width,canvas.height).data;
        let visiblePixels = 0;
        for (let i=3;i<pixels.length;i+=4) if (pixels[i] > 0) visiblePixels++;
        results.push({ id: entry.id, key: entry.key, expression: expression.id, ready: canvas.dataset.newGenAvatarReadyExpression === expression.id, visiblePixels });
      }
      host.remove();
    }
    return results;
  });
  expect(report).toHaveLength(348);
  for (const result of report) {
    expect(result.ready, result.key + "/" + result.expression).toBe(true);
    expect(result.visiblePixels, result.key + "/" + result.expression).toBeGreaterThan(100);
  }
});


test("N2 and N3 grammar-point preview controls open correctly and stay inside the chapter cards", async ({ page }) => {
  await prepare(page);
  await openTests(page);

  await page.locator("#dashboard-start").click();
  const n2Trigger = page.locator('#n2-chapter-grid [data-n2-points-toggle="1"]');
  await expect(n2Trigger).toBeVisible();
  await n2Trigger.click();
  await expect(page.locator('#n2-chapter-grid [data-n2-points-panel="1"]')).toBeVisible();

  await page.locator("#n2-world-back").click();
  await page.locator("#dashboard-n3-open").click();
  await expect(page.locator("#screen-n3-world .n3-world-hero h1")).toHaveText("文法N3");
  const n3Wrapper = page.locator("#n3-chapter-grid .n3-chapter-preview-wrap").first();
  const n3Trigger = n3Wrapper.locator("[data-n3-points-toggle]");
  await expect(n3Trigger).toBeVisible();
  const bounds = await n3Wrapper.evaluate(wrapper => {
    const button = wrapper.querySelector("[data-n3-points-toggle]");
    const card = wrapper.querySelector(".n3-chapter-card");
    const b = button.getBoundingClientRect(), c = card.getBoundingClientRect();
    return { buttonLeft:b.left, buttonRight:b.right, cardLeft:c.left, cardRight:c.right };
  });
  expect(bounds.buttonLeft).toBeGreaterThanOrEqual(bounds.cardLeft);
  expect(bounds.buttonRight).toBeLessThanOrEqual(bounds.cardRight);
  await n3Trigger.click();
  await expect(n3Wrapper.locator("[data-n3-points-panel]")).toBeVisible();
});


test("character profile renders honorary titles, keeps avatar changes in Settings, and centers dashboard shortcuts", async ({ page }) => {
  await prepare(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => page.locator("#screen-dashboard .player-shortcut-item").count()).toBe(3);
  const shortcutAlignment = await page.locator("#screen-dashboard .player-shortcut-item").evaluateAll(items => items.map(item => {
    const button = item.querySelector(".profile-detail-btn").getBoundingClientRect();
    const icon = item.querySelector(".player-shortcut-icon").getBoundingClientRect();
    const caption = item.querySelector(".player-shortcut-hint").getBoundingClientRect();
    return {
      iconCenterDelta: Math.abs((icon.left + icon.right) / 2 - (button.left + button.right) / 2),
      captionCenterDelta: Math.abs((caption.left + caption.right) / 2 - (button.left + button.right) / 2)
    };
  }));
  for (const item of shortcutAlignment) {
    expect(item.iconCenterDelta).toBeLessThanOrEqual(2.5);
    expect(item.captionCenterDelta).toBeLessThanOrEqual(2.5);
  }

  const statsIconGeometry = await page.locator("#dashboard-progress-btn").evaluate(button => {
    const wrapper = button.querySelector(".player-shortcut-icon");
    const rect = wrapper.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const style = getComputedStyle(wrapper);
    return {
      width: rect.width,
      height: rect.height,
      centerDeltaX: Math.abs((rect.left + rect.right) / 2 - (buttonRect.left + buttonRect.right) / 2),
      centerOffsetY: (rect.top + rect.bottom) / 2 - (buttonRect.top + buttonRect.bottom) / 2,
      backgroundImage: style.backgroundImage,
      backgroundSize: style.backgroundSize,
      backgroundPosition: style.backgroundPosition
    };
  });
  expect(statsIconGeometry.width).toBe(32);
  expect(statsIconGeometry.height).toBe(32);
  expect(statsIconGeometry.centerDeltaX).toBeLessThanOrEqual(2.5);
  expect(statsIconGeometry.centerOffsetY).toBeCloseTo(0, 0);
  expect(statsIconGeometry.backgroundImage).toContain("main-icons-transparent.png");
  expect(statsIconGeometry.backgroundSize).toBe("183px 103px");
  expect(statsIconGeometry.backgroundPosition).toBe("-144px -37px");

  await page.locator("#dashboard-avatar").click();
  await expect(page.locator("#screen-profile")).toHaveClass(/active/);
  await expect(page.locator("#kimatsu-change-avatar")).toHaveCount(0);
  const titlePanel = page.locator("#screen-profile .title-honors-panel");
  await titlePanel.locator("summary").click();
  await expect(titlePanel).toHaveAttribute("open", "");
  await expect(page.locator("#title-count")).not.toBeEmpty();
  const allTitles = page.locator("#title-gallery .title-chip");
  await expect(allTitles).not.toHaveCount(0);
  const total = await allTitles.count();
  const toggle = page.locator("#title-locked-toggle");
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect.poll(() => allTitles.count()).toBeLessThan(total);

  const companion = page.locator(".kimatsu-avatar-companion");
  await expect(companion).toBeVisible();
  const companionBottom = await companion.evaluate(node => parseFloat(getComputedStyle(node).bottom));
  expect(companionBottom).toBeGreaterThan(100);
});


test("player-card illustrated sprite artwork is active on 中級2 as well", async ({ page }) => {
  await prepare(page);
  const dashboard = page.locator("#screen-dashboard-chuukyu2");
  await expect(dashboard).toBeAttached();
  const shortcuts = [
    ["chuukyu2-dashboard-progress-btn", "-144px -37px"],
    ["chuukyu2-dashboard-sessions-btn", "-110px -38px"],
    ["chuukyu2-dashboard-mistakes-btn", "-75px -35px"]
  ];
  await expect(dashboard.locator(".player-card-actions .profile-detail-btn")).toHaveCount(3);
  for (const [id, expectedPosition] of shortcuts) {
    const button = dashboard.locator("#" + id);
    const wrapper = button.locator(".player-shortcut-icon");
    const style = await wrapper.evaluate(node => {
      const computed = getComputedStyle(node);
      return { image: computed.backgroundImage, size: computed.backgroundSize, position: computed.backgroundPosition };
    });
    expect(style.image).toContain("main-icons-transparent.png");
    expect(style.size).toBe("183px 103px");
    expect(style.position).toBe(expectedPosition);
    await expect(wrapper.locator("img")).toHaveCSS("display", "none");
  }
});


test("main revisions panel and artwork buttons retain the approved metallic/artwork treatment on both dashboards", async ({ page }) => {
  await prepare(page);
  await page.setViewportSize({ width: 1366, height: 900 });

  for (const rootSelector of ["#screen-dashboard", "#screen-dashboard-chuukyu2"]) {
    if (rootSelector === "#screen-dashboard-chuukyu2") {
      await page.locator("#screen-dashboard .course-switcher [data-course='2']").click();
      await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
    }

    const root = page.locator(rootSelector);
    const panel = root.locator(".main-revisions-section");
    await expect(panel).toBeVisible();
    const panelStyle = await panel.evaluate(node => {
      const style = getComputedStyle(node);
      return { backgroundImage: style.backgroundImage, color: style.color, borderRadius: style.borderRadius, borderColor: style.borderTopColor };
    });
    expect(panelStyle.backgroundImage).toContain("linear-gradient");
    expect(panelStyle.color).toBe("rgb(242, 245, 250)");
    expect(panelStyle.borderRadius).toBe("19px");

    const buttons = panel.locator(".main-revision-button");
    await expect(buttons).toHaveCount(2);
    for (const button of await buttons.all()) {
      await expect(button).toBeVisible();
      await expect.poll(() => button.locator(".main-revision-art").evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
      const style = await button.evaluate(node => {
        const computed = getComputedStyle(node);
        const art = node.querySelector(".main-revision-art");
        const rect = art.getBoundingClientRect();
        return {
          backgroundColor: computed.backgroundColor,
          backgroundImage: computed.backgroundImage,
          borderWidth: computed.borderTopWidth,
          borderRadius: computed.borderRadius,
          boxShadow: computed.boxShadow,
          artVisible: !!art && rect.width > 0 && rect.height > 0 && art.naturalWidth > 0
        };
      });
      expect(style.backgroundColor).toBe("rgba(0, 0, 0, 0)");
      expect(style.backgroundImage).toBe("none");
      expect(style.borderWidth).toBe("0px");
      expect(style.borderRadius).toBe("0px");
      expect(style.boxShadow).toBe("none");
      expect(style.artVisible).toBe(true);
    }

    const coursesChoice = root.locator(".main-revision-courses").locator("xpath=..");
    const testsChoice = root.locator(".main-revision-tests").locator("xpath=..");
    const layout = await root.locator(".main-revisions-actions").evaluate(node => getComputedStyle(node).flexDirection);
    expect(layout).toBe("column");
    const coursesBottom = await coursesChoice.boundingBox();
    const testsTop = await testsChoice.boundingBox();
    expect(coursesBottom.y + coursesBottom.height).toBeLessThanOrEqual(testsTop.y + 1);
    const coursesCaption = coursesChoice.locator(".main-revision-caption");
    const captionPosition = await coursesCaption.evaluate(node => {
      const caption = node.getBoundingClientRect();
      const button = node.previousElementSibling.getBoundingClientRect();
      return { below: caption.top >= button.bottom - 1, transform: getComputedStyle(node).transform };
    });
    expect(captionPosition.below).toBe(true);
    expect(captionPosition.transform).toBe("none");
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("#screen-dashboard-chuukyu2 .course-switcher [data-course='1']").click();
  await expect(page.locator("#screen-dashboard")).toHaveClass(/active/);
  const firstCaption = page.locator("#screen-dashboard .main-revision-courses").locator("xpath=following-sibling::*[1]");
  await expect(firstCaption).toBeVisible();
  expect(await firstCaption.evaluate(node => getComputedStyle(node).transform)).toBe("none");
  await page.locator("#screen-dashboard .course-switcher [data-course='2']").click();
  await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
  const secondCaption = page.locator("#screen-dashboard-chuukyu2 .main-revision-courses").locator("xpath=following-sibling::*[1]");
  await expect(secondCaption).toBeVisible();
  expect(await secondCaption.evaluate(node => getComputedStyle(node).transform)).toBe("none");
});


test("player-card shortcuts render the supplied illustrated sprite, not the legacy Gemini SVGs", async ({ page }) => {
  await prepare(page);
  const icons = await page.evaluate(() => {
    return [
      ["#dashboard-progress-btn", "-144px -37px"],
      ["#dashboard-sessions-btn", "-110px -38px"],
      ["#dashboard-mistakes-btn", "-75px -35px"]
    ].map(([selector, expectedPosition]) => {
      const wrapper = document.querySelector(selector + " .player-shortcut-icon");
      const image = wrapper.querySelector("img");
      const style = getComputedStyle(wrapper);
      return {
        selector,
        backgroundImage: style.backgroundImage,
        backgroundSize: style.backgroundSize,
        backgroundPosition: style.backgroundPosition,
        imageDisplay: getComputedStyle(image).display,
        expectedPosition
      };
    });
  });
  for (const icon of icons) {
    expect(icon.backgroundImage).toContain("main-icons-transparent.png");
    expect(icon.backgroundSize).toBe("183px 103px");
    expect(icon.backgroundPosition).toBe(icon.expectedPosition);
    expect(icon.imageDisplay).toBe("none");
  }
  const asset = await page.evaluate(async () => {
    const image = new Image();
    image.src = new URL("./assets/main-icons-transparent.png", location.href).href;
    await image.decode();
    return { width: image.naturalWidth, height: image.naturalHeight };
  });
  expect(asset).toEqual({ width: 1344, height: 756 });
});


test("Mini-jeux arcade renders four usable cards and a correctly sized banner in both courses", async ({ page }) => {
  await prepare(page, "1");
  for (const course of ["1", "2"]) {
    if (course === "2") {
      const courseTwoSwitch = page.locator("#screen-dashboard .course-switcher [data-course='2']");
      await expect(courseTwoSwitch).toBeVisible();
      await courseTwoSwitch.click();
      await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/, { timeout: 20_000 });
    }

    const dashboard = course === "2" ? "#screen-dashboard-chuukyu2" : "#screen-dashboard";
    const arcade = page.locator(dashboard + " .game-zone.arcade-zone");
    await expect(arcade).toBeVisible();
    await expect(arcade.locator(".game-card.arcade-card")).toHaveCount(4);
    const banner = arcade.locator(".arcade-heading-art");
    await expect(banner).toBeVisible();
    const image = await banner.evaluate(el => ({
      complete: el.complete,
      naturalWidth: el.naturalWidth,
      naturalHeight: el.naturalHeight,
      renderedWidth: el.getBoundingClientRect().width,
      renderedHeight: el.getBoundingClientRect().height
    }));
    expect(image.complete, "arcade banner should finish loading in course " + course).toBe(true);
    expect(image.naturalWidth, "arcade banner should have a real image source in course " + course).toBeGreaterThan(0);
    expect(image.renderedWidth, "arcade banner should not collapse in course " + course).toBeGreaterThan(0);
    expect(image.renderedHeight, "arcade banner should preserve visible height in course " + course).toBeGreaterThan(0);

    for (const mode of ["boss", "survival", "smart", "timed"]) {
      const card = arcade.locator('.game-card[data-mode="' + mode + '"]');
      await expect(card).toBeVisible();
      const bounds = await card.boundingBox();
      expect(bounds, mode + " card should have rendered geometry in course " + course).not.toBeNull();
      expect(bounds.width, mode + " card should not collapse in course " + course).toBeGreaterThan(100);
      expect(bounds.x + bounds.width, mode + " card should remain inside viewport in course " + course).toBeLessThanOrEqual((await page.evaluate(() => document.documentElement.clientWidth)) + 1);

      if (mode === "smart") {
        await expect(card).toHaveAttribute("aria-disabled", "true");
        await expect(card).toHaveClass(/is-locked/);
        continue;
      }
      await expect(card).toBeEnabled();
      await card.click();
      const dialog = page.locator("#mini-game-dialog");
      await expect(dialog).toBeVisible();
      const modalLayout = await dialog.evaluate(el => {
        const backdrop = el.getBoundingClientRect();
        const panel = el.querySelector('[role="dialog"]').getBoundingClientRect();
        const style = getComputedStyle(el);
        return {
          parentIsBody: el.parentElement === document.body,
          position: style.position,
          display: style.display,
          backdropBackground: style.backgroundColor,
          panelBackground: getComputedStyle(el.querySelector('[role="dialog"]')).backgroundImage,
          closeBorder: getComputedStyle(el.querySelector("#mini-game-dialog-close")).borderTopWidth,
          backdrop: { x: backdrop.x, y: backdrop.y, width: backdrop.width, height: backdrop.height },
          panel: { centerX: panel.left + panel.width / 2, centerY: panel.top + panel.height / 2 },
          viewport: { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight }
        };
      });
      expect(modalLayout.parentIsBody, "arcade dialog must be portaled directly under body").toBe(true);
      expect(modalLayout.position, "arcade backdrop must be fixed to the viewport").toBe("fixed");
      expect(modalLayout.display, "arcade backdrop must use its overlay layout").toBe("grid");
      expect(modalLayout.backdropBackground, "arcade backdrop must visibly dim the page").not.toBe("rgba(0, 0, 0, 0)");
      expect(modalLayout.panelBackground, "arcade dialog panel must have its designed background").toContain("gradient");
      expect(modalLayout.closeBorder, "arcade close control must use the designed border").not.toBe("0px");
      expect(modalLayout.backdrop.x).toBe(0);
      expect(modalLayout.backdrop.y).toBe(0);
      expect(modalLayout.backdrop.width).toBeGreaterThanOrEqual(modalLayout.viewport.width - 1);
      expect(modalLayout.backdrop.height).toBeGreaterThanOrEqual(modalLayout.viewport.height - 1);
      expect(Math.abs(modalLayout.panel.centerX - modalLayout.viewport.width / 2)).toBeLessThanOrEqual(4);
      expect(Math.abs(modalLayout.panel.centerY - modalLayout.viewport.height / 2)).toBeLessThanOrEqual(4);
      await expect(dialog.locator('[role="dialog"]')).toBeVisible();
      await expect(dialog.locator("#mini-game-dialog-title")).not.toBeEmpty();
      await expect(dialog.locator("#mini-game-dialog-description")).not.toBeEmpty();
      await expect(dialog.locator("#mini-game-dialog-cancel")).toBeVisible();
      await expect(dialog.locator("#mini-game-dialog-close")).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(card).toBeFocused();
    }
  }
});

test("Mini-jeux arcade stays inside desktop, tablet and mobile viewports", async ({ page }) => {
  await prepare(page);
  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    const arcade = page.locator("#screen-dashboard .game-zone.arcade-zone");
    await expect(arcade).toBeVisible();
    const dimensions = await arcade.evaluate(el => {
      const banner = el.querySelector(".arcade-heading-art").getBoundingClientRect();
      const cards = [...el.querySelectorAll(".game-card")].map(card => {
        const rect = card.getBoundingClientRect();
        return { left: rect.left, right: rect.right, width: rect.width, height: rect.height };
      });
      return {
        viewport: document.documentElement.clientWidth,
        banner: { left: banner.left, right: banner.right, width: banner.width, height: banner.height },
        cards,
        columns: getComputedStyle(el.querySelector(".game-grid")).gridTemplateColumns
      };
    });
    expect(dimensions.banner.width, viewport.name + ": banner should be visible").toBeGreaterThan(0);
    expect(dimensions.banner.right, viewport.name + ": banner should stay inside viewport").toBeLessThanOrEqual(dimensions.viewport + 1);
    expect(dimensions.cards).toHaveLength(4);
    for (const [index, card] of dimensions.cards.entries()) {
      expect(card.width, viewport.name + ": card " + index + " should not collapse").toBeGreaterThan(100);
      expect(card.height, viewport.name + ": card " + index + " should not collapse").toBeGreaterThan(90);
      expect(card.right, viewport.name + ": card " + index + " should stay inside viewport").toBeLessThanOrEqual(dimensions.viewport + 1);
    }
    await assertNoHorizontalOverflow(page, "arcade-" + viewport.name);
  }
});


test("bottom navigation stays visible on the 中級2 dashboard and keeps its destinations usable", async ({ page }) => {
  await prepare(page, "1");
  const bottomNav = page.locator("#mobile-nav");
  await page.locator("#screen-dashboard .course-switcher [data-course='2']").click();
  await expect(page.locator("#screen-dashboard-chuukyu2")).toHaveClass(/active/);
  await expect(bottomNav).toHaveClass(/visible/);
  await expect(bottomNav.locator('button[data-screen="progress"]')).toBeVisible();
  await expect(bottomNav.locator('button[data-screen="tests"]')).toBeVisible();
  await expect(bottomNav.locator('button[data-screen="profile"]')).toBeVisible();

  await bottomNav.locator('button[data-screen="progress"]').click();
  await expect(page.locator("#screen-progress")).toHaveClass(/active/);
  await expect(bottomNav).toHaveClass(/visible/);
  await expect(bottomNav.locator('button[data-screen="progress"]')).toHaveClass(/active/);
});
