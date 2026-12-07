(() => {
  "use strict";

  const CHECK_INTERVAL_MS = 60_000;
  const CHECK_URL = new URL("./index.html", window.location.href);
  const SAFE_SCREENS = new Set(["screen-dashboard", "screen-home"]);

  let baseline = null;
  let initialCheck = null;
  let updatePending = false;
  let checking = false;
  let notice = null;
  let noticeDismissed = false;

  const SUPPORTED_LANGUAGES = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];
  const language = () => {
    let saved = "";
    try { saved = localStorage.getItem("shinkanzenN2Language") || ""; } catch (_) {}
    const lang = saved || document.documentElement.lang || "fr";
    return SUPPORTED_LANGUAGES.includes(lang) ? lang : "fr";
  };

  const messages = {
    fr: "Une nouvelle version est disponible. Elle sera installée automatiquement à ton retour à l’accueil.",
    en: "A new version is available. It will be installed automatically when you return to the dashboard.",
    vi: "Đã có phiên bản mới. Bản cập nhật sẽ tự động được cài đặt khi bạn quay lại trang chính.",
    "zh-CN": "有新版本可用。返回主页时将自动更新。",
    "zh-TW": "有新版本可用。返回首頁時將自動更新。",
    ko: "새 버전이 있습니다. 대시보드로 돌아오면 자동으로 업데이트됩니다.",
    es: "Hay una nueva versión. Se instalará automáticamente cuando vuelvas al panel principal.",
    it: "È disponibile una nuova versione. Verrà installata automaticamente quando tornerai alla dashboard.",
    ne: "नयाँ संस्करण उपलब्ध छ। मुख्य पृष्ठमा फर्कँदा यो स्वतः अपडेट हुनेछ।",
    my: "ဗားရှင်းအသစ် ရရှိပါပြီ။ ပင်မစာမျက်နှာသို့ ပြန်ရောက်သောအခါ အလိုအလျောက် အပ်ဒိတ်လုပ်ပါမည်။",
    be: "Даступная новая версія. Яна ўсталюецца аўтаматычна, калі вы вернецеся на галоўную старонку."
  };

  const dismissLabels = {
    fr: "Masquer la notification de mise à jour",
    en: "Dismiss update notification",
    vi: "Đóng thông báo cập nhật",
    "zh-CN": "关闭更新通知",
    "zh-TW": "關閉更新通知",
    ko: "업데이트 알림 닫기",
    es: "Cerrar aviso de actualización",
    it: "Chiudi la notifica di aggiornamento",
    ne: "अपडेट सूचना बन्द गर्नुहोस्",
    my: "အပ်ဒိတ်အသိပေးချက်ကို ပိတ်ရန်",
    be: "Схаваць апавяшчэнне аб абнаўленні"
  };

  function updateNoticeLabel() {
    if (notice) notice.setAttribute("aria-label", dismissLabels[language()] || dismissLabels.fr);
  }

  function dismissNotice() {
    if (!notice) return;
    notice.remove();
    notice = null;
    noticeDismissed = true;
  }

  function activeScreen() {
    return document.querySelector(".screen.active")?.id || "";
  }

  function isSafeToReload() {
    return SAFE_SCREENS.has(activeScreen()) && !document.querySelector("[data-update-blocker='true']");
  }

  function showNotice() {
    if (notice || noticeDismissed || !document.body) return;
    notice = document.createElement("div");
    notice.id = "app-update-notice";
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    notice.setAttribute("tabindex", "0");
    updateNoticeLabel();
    notice.addEventListener("click", dismissNotice);
    notice.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        dismissNotice();
      }
    });
    notice.textContent = messages[language()] || messages.fr;
    Object.assign(notice.style, {
      position: "fixed",
      left: "50%",
      bottom: "max(16px, env(safe-area-inset-bottom))",
      transform: "translateX(-50%)",
      zIndex: "99999",
      width: "min( min(92vw, 520px), calc(100vw - 24px) )",
      padding: "12px 16px",
      borderRadius: "14px",
      background: "#172b46",
      color: "#fff",
      border: "1px solid rgba(255,255,255,.2)",
      boxShadow: "0 8px 28px rgba(0,0,0,.28)",
      font: "600 13px/1.5 system-ui, sans-serif",
      textAlign: "center",
      cursor: "pointer"
    });
    document.body.appendChild(notice);
  }

  function reloadIfSafe() {
    if (!updatePending || !isSafeToReload()) return;
    // Replace the current document only after the learner has left an active exercise.
    window.location.reload();
  }

  async function fetchCurrentHtml() {
    const url = new URL(CHECK_URL.href);
    url.searchParams.set("__app_update_check", String(Date.now()));
    const response = await fetch(url.href, {
      method: "GET",
      cache: "no-store",
      credentials: "same-origin",
      headers: { "Cache-Control": "no-cache" }
    });
    if (!response.ok) throw new Error("Update check returned " + response.status);
    return response.text();
  }

  async function checkForUpdate() {
    if (checking || document.visibilityState === "prerender") return;
    checking = true;
    try {
      const html = await fetchCurrentHtml();
      if (baseline === null) {
        baseline = html;
        return;
      }
      if (html !== baseline) {
        updatePending = true;
        showNotice();
        reloadIfSafe();
      }
    } catch (error) {
      // Network failures are expected while offline; retry on the next interval or tab focus.
      if (navigator.onLine) window.errorMonitor?.capture("pwa_update_error", error?.name || "UpdateCheckError", { resource: "index.html" });
      console.debug("[Update manager] Check skipped:", error.message);
    } finally {
      checking = false;
    }
  }

  const manualMessages = {
    fr: {button: "Mettre à jour le site", checking: "Vérification des mises à jour…", current: "Le site est à jour.", update: "Mise à jour disponible. Rechargement…", failed: "Vérification impossible. Réessaie lorsque tu es connecté."},
    en: {button: "Update site", checking: "Checking for updates…", current: "The site is up to date.", update: "Update found. Reloading…", failed: "Could not check. Try again when online."},
    vi: {button: "Cập nhật trang web", checking: "Đang kiểm tra cập nhật…", current: "Trang web đã được cập nhật.", update: "Có bản cập nhật. Đang tải lại…", failed: "Không thể kiểm tra. Hãy thử lại khi có mạng."},
    "zh-CN": {button: "更新网站", checking: "正在检查更新…", current: "网站已是最新版本。", update: "发现更新，正在重新加载…", failed: "无法检查更新，请联网后重试。"},
    "zh-TW": {button: "更新網站", checking: "正在檢查更新…", current: "網站已是最新版本。", update: "發現更新，正在重新載入…", failed: "無法檢查更新，請連線後重試。"},
    ko: {button: "사이트 업데이트", checking: "업데이트 확인 중…", current: "사이트가 최신 버전입니다.", update: "업데이트가 있습니다. 다시 불러옵니다…", failed: "확인할 수 없습니다. 인터넷 연결 후 다시 시도하세요."},
    es: {button: "Actualizar el sitio", checking: "Buscando actualizaciones…", current: "El sitio está actualizado.", update: "Actualización disponible. Recargando…", failed: "No se pudo comprobar. Inténtalo cuando tengas conexión."},
    it: {button: "Aggiorna il sito", checking: "Controllo aggiornamenti…", current: "Il sito è aggiornato.", update: "Aggiornamento disponibile. Ricaricamento…", failed: "Impossibile verificare. Riprova quando sei online."},
    ne: {button: "वेबसाइट अपडेट गर्नुहोस्", checking: "अपडेट जाँच्दै…", current: "साइट अद्यावधिक छ।", update: "अपडेट उपलब्ध छ। पुनः लोड हुँदैछ…", failed: "जाँच गर्न सकिएन। इन्टरनेट भएपछि फेरि प्रयास गर्नुहोस्।"},
    my: {button: "ဝဘ်ဆိုက်ကို အပ်ဒိတ်လုပ်ရန်", checking: "အပ်ဒိတ်စစ်ဆေးနေသည်…", current: "ဆိုက်သည် နောက်ဆုံးဗားရှင်းဖြစ်သည်။", update: "အပ်ဒိတ်ရှိသည်။ ပြန်လည်ဖွင့်နေသည်…", failed: "စစ်ဆေးမရပါ။ အင်တာနက်ရရှိချိန်တွင် ထပ်ကြိုးစားပါ။"},
    be: {button: "Абнавіць сайт", checking: "Праверка абнаўленняў…", current: "Сайт абноўлены.", update: "Даступнае абнаўленне. Перазагрузка…", failed: "Не ўдалося праверыць. Паспрабуйце зноў пры падключэнні."}
  };

  function updateButtonLabel() {
    const button = document.getElementById("settings-update-btn");
    const copy = manualMessages[language()] || manualMessages.fr;
    if (button && !button.disabled) button.textContent = copy.button;
  }

  updateButtonLabel();
  const languageObserver = new MutationObserver(() => { updateButtonLabel(); updateNoticeLabel(); });
  languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  window.addEventListener("storage", event => {
    if (event.key === "shinkanzenN2Language") updateButtonLabel();
  });

  async function manualUpdate() {
    const status = document.getElementById("settings-update-status");
    const button = document.getElementById("settings-update-btn");
    const text = manualMessages[language()] || manualMessages.fr;
    if (status) status.textContent = text.checking;
    if (button) button.disabled = true;
    try {
      if (initialCheck) await initialCheck;
      const html = await fetchCurrentHtml();
      if (baseline === null) baseline = html;
      if (html !== baseline || updatePending) {
        updatePending = true;
        if (status) status.textContent = text.update;
        window.setTimeout(() => window.location.reload(), 150);
      } else {
        if (status) status.textContent = text.current;
      }
    } catch (error) {
      if (status) status.textContent = text.failed;
      if (navigator.onLine) window.errorMonitor?.capture("pwa_update_error", error?.name || "ManualUpdateCheckError", { resource: "index.html" });
      console.debug("[Update manager] Manual check skipped:", error.message);
    } finally {
      if (button) button.disabled = false;
      updateButtonLabel();
    }
  }

  document.getElementById("settings-update-btn")?.addEventListener("click", manualUpdate);

  function onSafeNavigation() {
    if (updatePending) reloadIfSafe();
  }

  document.addEventListener("click", event => {
    if (event.target.closest("#global-home-btn, .brand, [data-update-safe-navigation]")) {
      window.setTimeout(onSafeNavigation, 250);
    }
  });
  const screenObserver = new MutationObserver(() => {
    if (activeScreen() === "screen-dashboard") reloadIfSafe();
  });
  screenObserver.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      if (updatePending) reloadIfSafe();
      else checkForUpdate();
    }
  });

  // Establish the exact HTML baseline for this open tab, then poll every minute.
  initialCheck = checkForUpdate();
  initialCheck.finally(() => {
    window.setInterval(checkForUpdate, CHECK_INTERVAL_MS);
  });
})();
