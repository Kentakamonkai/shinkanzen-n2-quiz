(() => {
  "use strict";
  const PROFILE_KEY = "n2-player-profile-v1";
  const MIN_AVATAR_ID = 100;
  const MAX_AVATAR_ID = 157;
  const EXPRESSIONS = new Set(["neutral", "happy", "surprised", "sad", "angry", "cheering"]);
  let host = null;
  let avatarId = null;
  let expression = "neutral";
  let runtimeReady = false;
  let sessionCompleted = false;
  let bubble = null;
  let bubbleTimer = 0;
  let currentSubject = "";
  let sessionStats = { answerCount: 0, correctStreak: 0, wrongStreak: 0 };

  function readAvatarId() {
    try {
      const profile = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
      const id = Number(profile.avatarId);
      return Number.isInteger(id) && id >= MIN_AVATAR_ID && id <= MAX_AVATAR_ID ? id : null;
    } catch (error) { return null; }
  }

  function ensureHost() {
    if (host?.isConnected) return host;
    host = document.createElement("div");
    host.id = "kimatsu-avatar-companion";
    host.className = "kimatsu-avatar-companion";
    host.setAttribute("role", "status");
    host.setAttribute("aria-live", "polite");
    host.addEventListener("click", () => {
      if (host.classList.contains("is-dashboard-interactive")) window.KIMATSUAvatarSuggestions?.open();
    });
    host.addEventListener("keydown", event => {
      if (!host.classList.contains("is-dashboard-interactive")) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        window.KIMATSUAvatarSuggestions?.open();
      }
    });
    const art = document.createElement("div");
    art.className = "kimatsu-avatar-companion-art";
    bubble = document.createElement("div");
    bubble.className = "kimatsu-avatar-dialogue";
    bubble.hidden = true;
    host.append(art, bubble);
    document.body.appendChild(host);
    return host;
  }

  function render() {
    const nextId = readAvatarId();
    if (nextId === null || !runtimeReady || !window.NewGenAvatarRuntime) {
      if (host) host.hidden = true;
      if (avatarId !== nextId) expression = "neutral";
      avatarId = nextId;
      return;
    }
    const target = ensureHost();
    if (avatarId !== nextId) expression = "neutral";
    avatarId = nextId;
    target.hidden = false;
    const activeScreen = document.querySelector(".screen.active");
    const dashboardActive = Boolean(document.getElementById("screen-dashboard")?.classList.contains("active"));
    const quizActive = Boolean(activeScreen && /quiz/i.test(activeScreen.id));
    target.classList.toggle("is-dashboard-interactive", dashboardActive);
    target.classList.toggle("is-quiz-screen", quizActive);
    if (dashboardActive) {
      target.setAttribute("role", "button");
      target.setAttribute("tabindex", "0");
      target.removeAttribute("aria-live");
      target.setAttribute("aria-label", window.KIMATSUAvatarSuggestions?.getTriggerLabel?.() || "Ouvrir une suggestion de révision");
      target.setAttribute("aria-description", window.KIMATSUAvatarSuggestions?.getTriggerDescription?.() || "Clique pour découvrir une révision proposée");
      target.setAttribute("title", window.KIMATSUAvatarSuggestions?.getTriggerLabel?.() || "Ouvrir une suggestion de révision");
    } else {
      target.setAttribute("role", "status");
      target.setAttribute("aria-live", "polite");
      target.removeAttribute("tabindex");
      target.setAttribute("aria-label", "Revision companion");
      target.removeAttribute("title");
      target.removeAttribute("aria-description");
    }
    target.dataset.expression = expression;
    if (currentSubject) target.dataset.subject = currentSubject;
    window.NewGenAvatarRuntime.renderInto(target.querySelector(".kimatsu-avatar-companion-art"), avatarId, { eager: true, expression });
  }

  function setExpression(nextExpression, eventAvatarId) {
    if (!EXPRESSIONS.has(nextExpression)) return;
    const requestedId = Number(eventAvatarId);
    avatarId = Number.isInteger(requestedId) && requestedId >= MIN_AVATAR_ID && requestedId <= MAX_AVATAR_ID ? requestedId : readAvatarId();
    expression = nextExpression;
    render();
  }

  function showDialogue(nextExpression, explicitMessage, context) {
    if (!["happy", "sad", "angry", "cheering"].includes(nextExpression)) return;
    const target = ensureHost();
    const locale = localStorage.getItem("shinkanzenN2Language") || document.documentElement.lang || "fr";
    const library = window.KIMATSUAvatarDialogueLibrary;
    const message = typeof explicitMessage === "string" && explicitMessage.trim()
      ? explicitMessage
      : library?.getRandom?.(nextExpression, locale, context) || "";
    if (!message) return;
    if (!bubble || !bubble.isConnected) bubble = target.querySelector(".kimatsu-avatar-dialogue");
    bubble.textContent = message;
    bubble.hidden = false;
    delete bubble.dataset.kind;
    window.clearTimeout(bubbleTimer);
    bubbleTimer = window.setTimeout(() => { if (bubble) bubble.hidden = true; }, nextExpression === "cheering" ? 9000 : 4800);
  }

  function showInstruction(message) {
    if (typeof message !== "string" || !message.trim()) return;
    const activeScreen = document.querySelector(".screen.active");
    if (!activeScreen || /quiz/i.test(activeScreen.id) || ["screen-result","screen-n3-result"].includes(activeScreen.id) || activeScreen.id === "screen-kanji-study" && document.querySelector("#kanji-quiz-view:not(.hidden)")) return;
    if (!readAvatarId() || !runtimeReady || !host || !host.isConnected || host.hidden) return;
    const target = host;
    if (!bubble || !bubble.isConnected) bubble = target.querySelector(".kimatsu-avatar-dialogue");
    window.clearTimeout(bubbleTimer);
    bubble.textContent = message;
    bubble.hidden = false;
    bubble.dataset.kind = "page-instruction";
    bubbleTimer = window.setTimeout(() => { if (bubble) { bubble.hidden = true; delete bubble.dataset.kind; } }, 5600);
  }
  function hideInstruction() {
    if (bubble?.dataset.kind !== "page-instruction") return;
    window.clearTimeout(bubbleTimer); bubbleTimer = 0;
    bubble.hidden = true;
    delete bubble.dataset.kind;
  }
  function resetToNeutral() {
    window.clearTimeout(bubbleTimer); bubbleTimer = 0;
    if (bubble) { bubble.hidden = true; delete bubble.dataset.kind; }
    setExpression("neutral");
  }
  function initialize() {
    render();
    const dashboardAvatar = document.getElementById("dashboard-avatar");
    if (dashboardAvatar) new MutationObserver(() => requestAnimationFrame(render)).observe(dashboardAvatar, { childList: true, subtree: true });
    // The floating companion must become non-interactive as soon as navigation leaves the dashboard.
    if (window.MutationObserver && document.body) {
      new MutationObserver(() => requestAnimationFrame(render)).observe(document.body, {
        attributes: true, attributeFilter: ["class"], subtree: true
      });
    }
  }

  window.addEventListener("new-gen-avatar-catalog-ready", () => { runtimeReady = true; render(); });
  window.addEventListener("kimatsu:player-avatar-updated", render);
  window.addEventListener("kimatsu:avatar-settings-changed", render);
  window.addEventListener("kimatsu:avatar-question-started", () => { sessionCompleted = false; resetToNeutral(); });
  window.addEventListener("kimatsu:avatar-session-exited", () => { sessionCompleted = true; resetToNeutral(); });
  window.addEventListener("kimatsu:avatar-session-started", event => {
    const detail = event.detail || {};
    sessionCompleted = false;
    sessionStats = { answerCount: 0, correctStreak: 0, wrongStreak: Number(detail.wrongStreak) || 0 };
    currentSubject = typeof detail.subject === "string" ? detail.subject : "";
    if (bubble) bubble.hidden = true;
    setExpression("neutral", detail.avatarId);
  });
  window.addEventListener("kimatsu:avatar-reaction", event => {
    const detail = event.detail || {};
    if (sessionCompleted) return;
    const nextExpression = detail.expression || "neutral";
    if (nextExpression === "angry" && Number(detail.wrongStreak) < 3) return;
    if (typeof detail.subject === "string" && detail.subject) currentSubject = detail.subject;
    const kind = detail.kind || "";
    const previousWrongStreak = sessionStats.wrongStreak;
    let context = detail.context || null;
    if (nextExpression === "happy") {
      sessionStats.answerCount++;
      sessionStats.correctStreak++;
      sessionStats.wrongStreak = 0;
      if (!context) {
        if (sessionStats.answerCount === 1) context = "first-correct";
        else if (previousWrongStreak > 0) context = "comeback";
        else if (sessionStats.correctStreak >= 5 && sessionStats.correctStreak % 5 === 0) context = "streak";
      }
    } else if (nextExpression === "sad" || nextExpression === "angry" || kind === "skipped" || kind === "timeout") {
      sessionStats.answerCount++;
      sessionStats.correctStreak = 0;
      sessionStats.wrongStreak = Number.isFinite(Number(detail.wrongStreak)) ? Number(detail.wrongStreak) : previousWrongStreak + 1;
      if (!context) {
        if (kind === "skipped" || kind === "timeout") context = kind;
        else if (sessionStats.wrongStreak === 1) context = "first-error";
        else if (nextExpression === "angry") context = "anger";
      }
    }
    setExpression(nextExpression, detail.avatarId);
    if (context) showDialogue(nextExpression === "neutral" ? "sad" : nextExpression, undefined, context);
  });
  window.addEventListener("kimatsu:avatar-session-completed", event => {
    const detail = event.detail || {};
    sessionCompleted = true;
    if (typeof detail.subject === "string" && detail.subject) currentSubject = detail.subject;
    setExpression("cheering", detail.avatarId);
    showDialogue("cheering", detail.message);
  });

  window.KIMATSUAvatarManager = {
    refresh: render,
    showInstruction,
    hideInstruction,
    setExpression,
    getState: () => ({ avatarId, expression, subject: currentSubject, sessionStats: { ...sessionStats }, visible: Boolean(host && !host.hidden) })
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
  if (window.NewGenAvatarRuntime?.getEntries?.().length === 58) { runtimeReady = true; render(); }
})();