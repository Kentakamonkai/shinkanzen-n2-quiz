(() => {
  "use strict";

  const PROFILE_KEY = "n2-player-profile-v1";
  const MIN_AVATAR_ID = 100;
  const MAX_AVATAR_ID = 144;
  let host = null;
  let avatarId = null;
  let expression = "neutral";
  let runtimeReady = false;

  function readAvatarId() {
    try {
      const profile = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
      const id = Number(profile.avatarId);
      return Number.isInteger(id) && id >= MIN_AVATAR_ID && id <= MAX_AVATAR_ID ? id : null;
    } catch (error) {
      return null;
    }
  }

  function dashboardIsActive() {
    return Boolean(document.getElementById("screen-dashboard")?.classList.contains("active"));
  }

  function ensureHost() {
    if (host?.isConnected) return host;
    host = document.createElement("div");
    host.id = "kimatsu-avatar-companion";
    host.className = "kimatsu-avatar-companion";
    host.setAttribute("aria-hidden", "true");
    host.dataset.expression = expression;
    document.body.appendChild(host);
    return host;
  }

  function render() {
    const nextId = readAvatarId();
    const visible = dashboardIsActive() && nextId !== null && runtimeReady;
    if (!visible) {
      if (host) host.hidden = true;
      if (avatarId !== nextId) expression = "neutral";
      avatarId = nextId;
      return;
    }

    const target = ensureHost();
    target.hidden = false;
    if (avatarId !== nextId) expression = "neutral";
    avatarId = nextId;
    target.dataset.expression = expression;
    window.NewGenAvatarRuntime.renderInto(target, avatarId, { eager: true, expression });
  }

  function setExpression(nextExpression, eventAvatarId) {
    const allowed = new Set(["neutral", "happy", "surprised", "sad", "angry", "cheering"]);
    if (!allowed.has(nextExpression)) return;
    const requestedId = Number(eventAvatarId);
    if (Number.isInteger(requestedId) && requestedId >= MIN_AVATAR_ID && requestedId <= MAX_AVATAR_ID) {
      avatarId = requestedId;
    } else {
      avatarId = readAvatarId();
    }
    expression = nextExpression;
    render();
  }

  function observeDashboard() {
    const dashboard = document.getElementById("screen-dashboard");
    const avatar = document.getElementById("dashboard-avatar");
    if (dashboard) {
      new MutationObserver(render).observe(dashboard, { attributes: true, attributeFilter: ["class"] });
    }
    if (avatar) {
      new MutationObserver(() => requestAnimationFrame(render)).observe(avatar, { childList: true, subtree: true });
    }
    render();
  }

  window.addEventListener("new-gen-avatar-catalog-ready", () => {
    runtimeReady = true;
    render();
  });
  window.addEventListener("kimatsu:player-avatar-updated", render);
  window.addEventListener("kimatsu:avatar-reaction", event => {
    const detail = event.detail || {};
    setExpression(detail.expression || "neutral", detail.avatarId);
  });
  window.addEventListener("kimatsu:avatar-session-completed", event => {
    const detail = event.detail || {};
    setExpression("cheering", detail.avatarId);
  });

  window.KIMATSUAvatarManager = {
    refresh: render,
    setExpression,
    getState: () => ({ avatarId, expression, visible: Boolean(host && !host.hidden) })
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", observeDashboard, { once: true });
  } else {
    observeDashboard();
  }
  if (window.NewGenAvatarRuntime?.getEntries?.().length === 45) {
    runtimeReady = true;
    render();
  }
})();