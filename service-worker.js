const CACHE_NAME = "akamonkai-study-pwa-v2";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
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
  "./onboarding.js",
  "./collective-sync.js",
  "./collective-dashboard.js",
  "./theme-betsu-data.js",
  "./theme-betsu.js",
  "./admin.js",
  "./pwa.js",
  "./assets/panda-chibi.svg",
  "./assets/panda-chibi-happy.svg",
  "./assets/panda-chibi-worried.svg",
  "./assets/app-icon.svg",
  "./assets/boss-teacher.webp"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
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
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone()).catch(() => {});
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