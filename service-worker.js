const CACHE_PREFIX = "akamonkai-study-pwa-";
const CACHE_NAME = "akamonkai-study-pwa-v158";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest?v=20261223-kimatsu-app-icon2",
  "./scripts/progress-chart-utils.js",
  "./avatar-new-gen-runtime.js",
  "./avatar-reactions.js",
  "./avatar-reactions.css",
  "./avatar-dialogue-library.js",
  "./avatar-settings.js",
  "./kimatsu-avatar-manager.js",
  "./avatar-page-guidance.js?v=20261223-dashboard-choice1",
  "./avatar-suggestions.js",
  "./avatar-suggestions.css",
  "./kimatsu-avatar-manager.css",
  "./assets/Avatars New Gen/avatar-catalog.new-gen.json",
  "./scripts/progress-dashboard-utils.js",
  "./progress-dashboard.js",
  "./progress-dashboard.css",
  "./scripts/kotoba-canonical-runtime.js",
  "./scripts/kotoba-canonical-legacy-adapter.js",
  "./scripts/kotoba-canonical-browser-bootstrap.js",
  "./scripts/kotoba-main-consumer-adapter.js",
  "./scripts/kotoba-n3-consumer-adapter.js",
  "./scripts/kotoba-kanji-study-adapter.js",
  "./scripts/kotoba-theme-betsu-adapter.js",
  "./scripts/kotoba-random-all-adapter.js",
  "./exam-calendar.js",
  "./exam-calendar.css",
  "./error-monitor.js",
  "./update-manager.js",
  "./course-structure.js",
  "./dashboard-home-layout.js",
  "./course-structure.css",
  "./courses-chuukyu1.js",
  "./courses-chuukyu1.css",
  "./main-revisions-effects.css",
  "./dashboard-request-repairs.css",
  "./n2-extra-questions.js",
  "./n3-generated-explanations-i18n.js",
  "./n3-prompt-translations-i18n.js",
  "./n3-manual-prompt-translations-fr.js",
  "./settings-sharing.js",
  "./contextual-dictionary-data.js",
  "./contextual-dictionary.js",
  "./admin-design-lab.js",
  "./admin-homepage-lab.js",
  "./admin-onboarding-lab.js",
  "./live-localization.js",
  "./n2-extra-question-corrections.js",
  "./styles.css",
  "./n2-course.js",
  "./n2-course.css",
  "./courses/n2-lessons-11-20.json",
  "./tests-page-enhancements.css",
  "./never-shown-questions.css",
  "./tests-page-enhancements.js",
  "./never-shown-questions.js",
  "./dashboard-button-materials.css",
  "./data.js",
  "./vocabulary.js",
  "./vocabulary-day2.js",
  "./vocabulary-day3.js",
  "./vocabulary-day4.js",
  "./vocabulary-day5.js",
  "./vocabulary-day6.js",
  "./vocabulary-week2-day1.js",
  "./vocabulary-week2-day2.js",
  "./vocabulary-week2-day3.js",
  "./vocabulary-week2-day4.js",
  "./vocabulary-week2-day5.js",
  "./vocabulary-week2-day6.js",
  "./vocabulary-week3-day1.js",
  "./vocabulary-week3-day2.js",
  "./vocabulary-week3-day3.js",
  "./vocabulary-week3-day4.js",
  "./vocabulary-week3-day5.js",
  "./vocabulary-week3-day6.js",
  "./question-translations.js",
  "./question-explanations.js",
  "./n3-manual-data.js",
  "./n3-data.js",
  "./random-all-results.js",
  "./app.js",
  "./n3.js",
  "./n2.js",
  "./kanji-study-data.js",
  "./kanji-study-data-1-90.js",
  "./kanji-study-data-91-190.js",
  "./kanji-study-data-191-250.js",
  "./kanji-study.js",
  "./vocabulary-definitions.js",
  "./vocabulary-definitions-i18n.js",
  "./vocabulary-bridge.js",
  "./onboarding-intro-refresh.js?v=20261222-semester-overview2",
  "./onboarding-intro-refresh.css?v=20261222-semester-overview1",
  "./onboarding.js",
  "./collective-sync.js",
  "./collective-dashboard.js",
  "./theme-betsu-data.js",
  "./theme-betsu-chapters-6-7.js",
  "./theme-betsu-chuukyu2-data.js",
  "./theme-betsu.js",
  "./question-lists.js",
  "./music-challenges.js",
  "./random-all-quiz.js",
  "./admin-changelog.js",
  "./admin.js",
  "./pwa.js",
  "./push-notifications.js",
  "./assets/panda-chibi.svg",
  "./assets/Logo kimatsu.png",
  "./assets/Logo kimatsu.png?v=20261223-kimatsu-app-icon2",
  "./assets/Logo étoile.png",
  "./brand-panda-refresh.css?v=20261221-app-logo-settings-i18n2",
  "./assets/icons/gemini-stats-chart.svg",
  "./assets/icons/gemini-sessions-folder-play.svg",
  "./assets/icons/gemini-mistakes-target.svg",
  "./assets/icons/sessions-cassette.svg",
  "./assets/icons/sessions-folder-play-reference.svg",

  "./assets/icons/nav-home.png",
  "./assets/icons/nav-profile.svg",
  "./assets/revisions-courses.webp",
  "./assets/revisions-tests.webp",
  "./assets/settings-button-transparent.png",
  "./assets/admin-button-transparent.png",
  "./assets/courses-button-transparent.png",
  "./assets/tests-button-transparent.png",
  "./assets/mini-game-button-transparent.png",
  "./assets/content-block.jpeg",
  "./assets/courses-title-block.jpeg",
  "./assets/tests-title-block.jpeg",
  "./assets/mini-games-title.jpeg",
  "./assets/icons-sheet.jpeg",
  "./assets/important-icons.jpeg",
  "./assets/main-icons-transparent.png",
  "./assets/admin-icon.jpeg",
  "./assets/settings-icon.jpeg"
];
function reportWorkerError(error, resource) {
  const payload = { type: "akamonkai-sw-error", errorName: error && error.name ? String(error.name) : "ServiceWorkerError", resource: String(resource || "service-worker.js").split("?")[0].slice(0, 120) };
  self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(clients => clients.forEach(client => client.postMessage(payload))).catch(() => {});
}
self.addEventListener("error", event => reportWorkerError(event.error, "service-worker.js"));
self.addEventListener("unhandledrejection", event => reportWorkerError(event.reason, "service-worker.js"));

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()).catch(error => { reportWorkerError(error, "app-shell-cache"); throw error; }));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()).catch(error => { reportWorkerError(error, "cache-activation"); throw error; }));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME).catch(error => { reportWorkerError(error, "cache-open"); throw error; });
        cache.put(request, response.clone()).catch(error => reportWorkerError(error, "cache-write"));
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request, {ignoreSearch: true});
      if (cached) return cached;
      if (request.mode === "navigate") return caches.match("./index.html");
      throw error;
    }
  })());
});

self.addEventListener("push", event => {
  event.waitUntil((async () => {
    let data = {};
    try { data = event.data ? event.data.json() : {}; }
    catch (_) { data = { body: event.data ? event.data.text() : "" }; }
    const title = String(data.title || "Akamonkai · Révisions").slice(0, 80);
    const options = {
      body: String(data.body || "").slice(0, 240),
      icon: new URL("./assets/Logo%20kimatsu.png", self.registration.scope).href,
      badge: new URL("./assets/Logo%20kimatsu.png", self.registration.scope).href,
      data: { url: data.url || "./" },
      tag: data.tag || "akamonkai-announcement",
      renotify: false
    };
    await self.registration.showNotification(title, options);
  })());
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil((async () => {
    const target = new URL(event.notification.data?.url || "./", self.registration.scope).href;
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if (client.url.startsWith(self.registration.scope) && "focus" in client) {
        await client.focus();
        if ("navigate" in client && client.url !== target) await client.navigate(target);
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(target);
  })());
});
