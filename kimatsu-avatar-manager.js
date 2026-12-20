(() => {
  "use strict";
  const PROFILE_KEY = "n2-player-profile-v1";
  const MIN_AVATAR_ID = 100;
  const MAX_AVATAR_ID = 144;
  const EXPRESSIONS = new Set(["neutral", "happy", "surprised", "sad", "angry", "cheering"]);
  let host = null;
  let avatarId = null;
  let expression = "neutral";
  let runtimeReady = false;
  let sessionCompleted = false;
  let bubble = null;
  let bubbleTimer = 0;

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
    target.dataset.expression = expression;
    window.NewGenAvatarRuntime.renderInto(target.querySelector(".kimatsu-avatar-companion-art"), avatarId, { eager: true, expression });
  }

  function setExpression(nextExpression, eventAvatarId) {
    if (!EXPRESSIONS.has(nextExpression)) return;
    const requestedId = Number(eventAvatarId);
    avatarId = Number.isInteger(requestedId) && requestedId >= MIN_AVATAR_ID && requestedId <= MAX_AVATAR_ID ? requestedId : readAvatarId();
    expression = nextExpression;
    render();
  }

  function showDialogue(nextExpression, explicitMessage) {
    if (!["happy", "sad", "angry", "cheering"].includes(nextExpression)) return;
    const target = ensureHost();
    const locale = localStorage.getItem("shinkanzenN2Language") || document.documentElement.lang || "fr";
    const library = window.KIMATSUAvatarDialogueLibrary;
    const message = typeof explicitMessage === "string" && explicitMessage.trim()
      ? explicitMessage
      : library?.getRandom?.(nextExpression, locale) || "";
    if (!message) return;
    if (!bubble || !bubble.isConnected) bubble = target.querySelector(".kimatsu-avatar-dialogue");
    bubble.textContent = message;
    bubble.hidden = false;
    window.clearTimeout(bubbleTimer);
    bubbleTimer = window.setTimeout(() => { if (bubble) bubble.hidden = true; }, nextExpression === "cheering" ? 9000 : 4800);
  }

  function initialize() {
    render();
    const dashboardAvatar = document.getElementById("dashboard-avatar");
    if (dashboardAvatar) new MutationObserver(() => requestAnimationFrame(render)).observe(dashboardAvatar, { childList: true, subtree: true });
  }

  window.addEventListener("new-gen-avatar-catalog-ready", () => { runtimeReady = true; render(); });
  window.addEventListener("kimatsu:player-avatar-updated", render);
  window.addEventListener("kimatsu:avatar-session-started", event => {
    const detail = event.detail || {};
    sessionCompleted = false;
    if (bubble) bubble.hidden = true;
    setExpression("neutral", detail.avatarId);
  });
  window.addEventListener("kimatsu:avatar-reaction", event => {
    const detail = event.detail || {};
    if (sessionCompleted) return;
    const nextExpression = detail.expression || "neutral";
    if (nextExpression === "angry" && Number(detail.wrongStreak) < 3) return;
    setExpression(nextExpression, detail.avatarId);
    showDialogue(nextExpression);
  });
  window.addEventListener("kimatsu:avatar-session-completed", event => {
    const detail = event.detail || {};
    sessionCompleted = true;
    setExpression("cheering", detail.avatarId);
    showDialogue("cheering", detail.message);
  });

  window.KIMATSUAvatarManager = {
    refresh: render,
    setExpression,
    getState: () => ({ avatarId, expression, visible: Boolean(host && !host.hidden) })
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
  if (window.NewGenAvatarRuntime?.getEntries?.().length === 45) { runtimeReady = true; render(); }
})();