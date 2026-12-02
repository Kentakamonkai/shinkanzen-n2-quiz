"use strict";
(() => {
  const select = document.getElementById("language-select");
  if (!select) return;

  let queued = false;
  let refreshing = false;
  let observer;

  function refreshCurrentLanguage() {
    if (refreshing) return;
    const language = window.getAppLanguage?.() || select.value;
    if (!language) return;

    refreshing = true;
    observer?.disconnect();

    try {
      select.value = language;
      // Reuse the site's own language-change pipeline so each subject module
      // re-renders newly inserted content using the current language.
      select.dispatchEvent(new Event("change", { bubbles: true }));
      window.N3Study?.translate?.();
      window.collectiveDashboard?.translate?.();
      window.applyOnboardingTranslations?.();
    } finally {
      refreshing = false;
      observer?.observe(document.body, { childList: true, subtree: true });
    }
  }

  function queueRefresh() {
    if (queued || refreshing) return;
    queued = true;
    setTimeout(() => {
      queued = false;
      refreshCurrentLanguage();
    }, 180);
  }

  observer = new MutationObserver(mutations => {
    if (refreshing) return;
    // Only react to added DOM content. Text-only updates are already handled
    // by the component that owns them and should not trigger a full refresh.
    if (mutations.some(mutation => mutation.addedNodes.length > 0)) queueRefresh();
  });

  observer.observe(document.body, { childList: true, subtree: true });

  // Run once after the app's initial modules have completed their first render.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(refreshCurrentLanguage, 250), { once: true });
  } else {
    setTimeout(refreshCurrentLanguage, 250);
  }
})();
