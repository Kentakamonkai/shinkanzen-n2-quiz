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
      // Run the existing language-change pipeline so page modules re-render
      // new localized blocks with the user's saved language.
      select.dispatchEvent(new Event("change", { bubbles: true }));
      window.N3Study?.translate?.();
      window.collectiveDashboard?.translate?.();
      window.applyOnboardingTranslations?.();
    } finally {
      refreshing = false;
      observer?.observe(document.body, { childList: true, subtree: true });
    }
  }

  function isLocalizationRelevant(mutation) {
    if (!mutation.addedNodes.length) return false;
    const target = mutation.target instanceof Element ? mutation.target : mutation.target.parentElement;
    // Quiz answer/feedback rendering is frequent and already localized by its
    // own renderer; avoid resetting or refreshing during an active question.
    if (target?.closest("#screen-quiz, #screen-n3-quiz, #screen-theme-quiz, #screen-kanji-study, [data-no-locale-refresh]")) return false;

    return Array.from(mutation.addedNodes).some(node => {
      if (!(node instanceof Element)) return false;
      return node.matches(
        ".screen, [data-localization-refresh], [data-i18n], [data-onboarding], [data-player-feature], [data-collective], [data-n2-text], [data-localized-content]"
      ) || !!node.querySelector(
        "[data-localization-refresh], [data-i18n], [data-onboarding], [data-player-feature], [data-collective], [data-n2-text], [data-localized-content]"
      );
    });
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
    if (!refreshing && mutations.some(isLocalizationRelevant)) queueRefresh();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // Apply the saved language once after every page module has initialized.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(refreshCurrentLanguage, 300), { once: true });
  } else {
    setTimeout(refreshCurrentLanguage, 300);
  }
})();
