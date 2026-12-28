"use strict";
(function () {
  function canonicalQuestionId(question) {
    const value = question && (question._canonicalQuestionId || question.canonicalId);
    if (typeof value !== "string") return null;
    const id = value.trim();
    if (!/^[A-Za-z0-9][A-Za-z0-9._:-]{0,159}$/.test(id)) return null;
    return id;
  }

  // Playwright (and other WebDriver-controlled browsers) must never create
  // anonymous Supabase identities or contribute to real class statistics.
  const IS_AUTOMATED_TEST = navigator.webdriver === true ||
    new URLSearchParams(window.location.search).has("e2e");
  if (IS_AUTOMATED_TEST) {
    const noData = async () => [];
    window.collectiveSync = {
      ready: Promise.resolve(false),
      flush: async () => false,
      pendingCount: () => 0,
      recordAnswer: async () => false,
      questionKey,
      canonicalQuestionId,
      recordSession: async () => false,
      getOverview: async () => ({}),
      getWeakPoints: noData,
      getSubjectStats: noData,
      getDailyStats: noData,
      getRecentActivity: noData,
      setPlayerNickname: async () => false,
      getPlayerNicknames: noData,
      getPlayerStats: noData,
      reportQuestion: async () => false,
      reportClientError: async () => false,
      getAdminClientErrors: noData,
      getQuestionReports: noData,
      invokePush: async () => false
    };
    console.info("[Collective sync] Automated browser detected; remote writes and statistics are disabled.");
    return;
  }

  const SUPABASE_URL = "https://zrrglzpbuyujvqgvtvah.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_YE71lg8R4RQqeh3UmbWSNQ_s2D7fqpe";
  const OUTBOX_KEY = "shinkanzen-collective-outbox-v1";
  const MAX_RETRY_MS = 5 * 60 * 1000;

  let client = null;
  let identityPromise = null;
  let lastNickname = null;
  let lastAvatarId = null;
  let lastAvatarCatalogVersion = null;
  let flushing = false;
  let retryTimer = null;
  let retryDelay = 2000;

  function getClient() {
    if (client) return client;
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      throw new Error("Supabase client library did not load.");
    }
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: false }
    });
    return client;
  }

  async function ensureIdentity() {
    if (identityPromise) return identityPromise;
    identityPromise = (async function () {
      const supabase = getClient();
      const current = await supabase.auth.getSession();
      if (current.error) throw current.error;
      if (current.data && current.data.session) return current.data.session;
      const created = await supabase.auth.signInAnonymously();
      if (created.error) throw created.error;
      if (!created.data || !created.data.session) throw new Error("Anonymous sign-in did not return a session.");
      return created.data.session;
    })().catch(function (error) {
      identityPromise = null;
      window.errorMonitor?.capture("supabase_sync_error", error?.name || "AuthError");
      throw error;
    });
    return identityPromise;
  }

  function readOutbox() {
    try {
      const value = JSON.parse(localStorage.getItem(OUTBOX_KEY) || "[]");
      return Array.isArray(value) ? value.filter(item => item && item.id && item.type && item.args) : [];
    } catch (error) {
      console.warn("[Collective sync] Could not read the local outbox.", error);
      return [];
    }
  }

  function writeOutbox(items) {
    try {
      localStorage.setItem(OUTBOX_KEY, JSON.stringify(items));
      return true;
    } catch (error) {
      console.error("[Collective sync] Could not persist the outbox; this event was not queued.", error);
      return false;
    }
  }

  function enqueue(type, id, args) {
    const items = readOutbox();
    if (!items.some(item => item.id === id)) items.push({ id, type, args, queuedAt: new Date().toISOString() });
    if (!writeOutbox(items)) return false;
    scheduleFlush(0);
    return true;
  }

  function questionKey(question, subjectId) {
    const source = question && question._sourceSubject
      ? question._sourceSubject
      : (String(subjectId || "").startsWith("theme-betsu-")
          ? String(subjectId)
          : (question && (/^w[1-3]d[1-6]_/.test(question.id || "") || Number.isInteger(question.week))
              ? "vocabulary" : "grammar"));
    const themeKanji = source === "theme-betsu-kanji";
    const id = question && question._sourceSubject && String(question._sourceSubject).startsWith("theme-betsu-")
      ? String(question.term || question.grammar || question.kanji || question.prompt || question.id || "unknown") +
        (themeKanji ? ":" + String(question.group || "unknown") : "")
      : (question && question.id ? String(question.id) : String((question && (question.grammar || question.term)) || "unknown"));
    return source + ":" + id.slice(0, 180);
  }

  function answerSubjectId(question, sessionSubjectId) {
    const source = String(question && question._sourceSubject || "");
    if (source === "grammar") return "grammar-n2";
    if (["n3-grammar", "vocabulary", "kanji"].includes(source) || source.startsWith("theme-betsu-")) return source;
    return String(sessionSubjectId || "grammar-n2");
  }

  async function sendTask(task) {
    await ensureIdentity();
    const method = task.type === "answer" ? "record_group_answer_scoped" : "record_group_session_scoped";
    const args = Object.assign({ p_course_id: "1" }, task.args || {});
    if (task.type === "answer" && !Object.prototype.hasOwnProperty.call(args, "p_canonical_question_id")) args.p_canonical_question_id = null;
    const response = await getClient().rpc(method, args);
    if (response.error) throw response.error;
  }

  async function flushOutbox() {
    if (flushing || !navigator.onLine) return;
    flushing = true;
    try {
      await ensureIdentity();
      while (navigator.onLine) {
        const items = readOutbox();
        if (!items.length) break;
        const task = items[0];
        try {
          await sendTask(task);
          const latest = readOutbox();
          writeOutbox(latest.filter(item => item.id !== task.id));
          retryDelay = 2000;
        } catch (error) {
          window.errorMonitor?.capture("supabase_sync_error", error?.name || "SyncError");
          console.warn("[Collective sync] Queued event will be retried.", task.type, error);
          scheduleFlush(retryDelay);
          retryDelay = Math.min(MAX_RETRY_MS, retryDelay * 2);
          break;
        }
      }
    } catch (error) {
      console.warn("[Collective sync] Connection unavailable; queued events remain on this device.", error);
      scheduleFlush(retryDelay);
      retryDelay = Math.min(MAX_RETRY_MS, retryDelay * 2);
    } finally {
      flushing = false;
      if (!readOutbox().length) retryDelay = 2000;
    }
  }

  function scheduleFlush(delay) {
    if (retryTimer) clearTimeout(retryTimer);
    retryTimer = setTimeout(function () {
      retryTimer = null;
      void flushOutbox();
    }, Math.max(0, Number(delay) || 0));
  }

  async function recordAnswer(question, selected, quizState) {
    try {
      if (!question || !quizState || !quizState.sessionId || !quizState.subjectId) return false;
      const subjectId = answerSubjectId(question, quizState.subjectId);
      const selectedIndex = Number(selected);
      const args = {
        p_session_id: String(quizState.sessionId),
        p_question_key: questionKey(question, quizState.subjectId),
        p_subject_id: subjectId,
        p_is_correct: selectedIndex >= 0 && selectedIndex === Number(question.answer),
      p_canonical_question_id: canonicalQuestionId(question),
        p_course_id: String(quizState.courseId) === "2" ? "2" : "1"
      };
      const id = "answer:" + args.p_course_id + ":" + args.p_session_id + ":" + args.p_question_key;
      return enqueue("answer", id, args);
    } catch (error) {
      console.warn("[Collective sync] Answer could not be queued.", error);
      return false;
    }
  }

  async function recordSession(quizState, result) {
    try {
      if (!quizState || !quizState.sessionId || !quizState.subjectId || !result) return false;
      const total = Math.max(0, Number(result.answered) || 0);
      const correct = Math.max(0, Math.min(total, Number(result.score) || 0));
      const args = {
        p_session_id: String(quizState.sessionId),
        p_subject_id: String(quizState.subjectId),
        p_total_questions: total,
        p_correct_answers: correct,
        p_course_id: String(quizState.courseId) === "2" ? "2" : "1"
      };
      return enqueue("session", "session:" + args.p_course_id + ":" + args.p_session_id + ":" + args.p_subject_id, args);
    } catch (error) {
      console.warn("[Collective sync] Session could not be queued.", error);
      return false;
    }
  }

  async function setPlayerNickname(nickname, avatarId, avatarCatalogVersion) {
    const clean = String(nickname || "").trim().slice(0, 18);
    const parsedAvatarId = Number.isInteger(Number(avatarId)) ? Number(avatarId) : null;
    const catalogVersion = String(avatarCatalogVersion || "legacy-unknown").trim().slice(0, 40);
    if (!clean || (clean === lastNickname && parsedAvatarId === lastAvatarId && catalogVersion === lastAvatarCatalogVersion)) return true;
    try {
      await ensureIdentity();
      const response = await getClient().rpc("set_player_profile", {
        p_nickname: clean,
        p_avatar_id: parsedAvatarId,
        p_avatar_catalog_version: catalogVersion
      });
      if (response.error) throw response.error;
      lastNickname = clean;
      lastAvatarId = parsedAvatarId;
      lastAvatarCatalogVersion = catalogVersion;
      return true;
    } catch (error) {
      window.errorMonitor?.capture("player_profile_error", error?.name || "ProfileSyncError");
      console.warn("[Collective sync] Player profile was not synced.", error);
      return false;
    }
  }
  async function reportClientError(payload) {
    try {
      await ensureIdentity();
      const response = await getClient().from("client_error_events").insert(payload);
      if (response.error) throw response.error;
      return true;
    } catch (error) {
      console.warn("[Client error monitor] Event could not be submitted.", error?.name || "MonitoringError");
      return false;
    }
  }

  async function getAdminClientErrors() {
    await ensureIdentity();
    const response = await getClient().rpc("get_admin_client_errors", { p_admin_code: "0705" });
    if (response.error) throw response.error;
    const grouped = new Map();
    const recentCutoff = Date.now() - 15 * 60 * 1000;
    (response.data || []).forEach(row => {
      let item = grouped.get(row.fingerprint);
      if (!item) {
        item = Object.assign({}, row, { occurrences: 0, recent_15m: 0, first_seen: row.bucket_start, last_seen: row.bucket_start });
        grouped.set(row.fingerprint, item);
      }
      item.occurrences += Number(row.occurrences || 0);
      const time = Date.parse(row.bucket_start);
      if (Number.isFinite(time) && time >= recentCutoff) item.recent_15m += Number(row.occurrences || 0);
      if (time < Date.parse(item.first_seen)) item.first_seen = row.bucket_start;
      if (time > Date.parse(item.last_seen)) item.last_seen = row.bucket_start;
    });
    return Array.from(grouped.values()).map(item => Object.assign(item, {
      severity: item.recent_15m >= 5 ? "critical" : item.recent_15m >= 2 ? "warning" : "info"
    })).sort((a, b) => b.recent_15m - a.recent_15m || Date.parse(b.last_seen) - Date.parse(a.last_seen));
  }

  async function getPlayerAvatars(adminCode) {
    await ensureIdentity();
    const response = await getClient().rpc("get_admin_player_avatars", { p_admin_code: String(adminCode || "") });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }

  async function reportQuestion(payload) {
    try {
      if (!payload || !String(payload.issue_details || "").trim()) return false;
      await ensureIdentity();
      const response = await getClient().rpc("submit_question_report", { p_payload: payload });
      if (response.error) throw response.error;
      return !!response.data;
    } catch (error) {
      console.warn("[Collective sync] Question report could not be submitted.", error);
      return false;
    }
  }

  async function getQuestionReports(adminCode) {
    await ensureIdentity();
    const response = await getClient().rpc("get_admin_question_reports", { p_admin_code: String(adminCode || "") });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }
  async function getPlayerNicknames(adminCode) {
    await ensureIdentity();
    const response = await getClient().rpc("get_admin_player_nicknames", { p_admin_code: String(adminCode || "") });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }
  async function getPlayerStats(adminCode, courseId) {
    await ensureIdentity();
    const response = await getClient().rpc("get_admin_player_stats_scoped", {
      p_admin_code: String(adminCode || ""),
      p_course_id: normalizedCourseId(courseId)
    });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }
  function normalizedCourseId(courseId) {
    return String(courseId) === "2" ? "2" : "1";
  }
  async function getOverview(courseId) {
    await ensureIdentity();
    const response = await getClient().rpc("get_group_overview_scoped", { p_course_id: normalizedCourseId(courseId) });
    if (response.error) throw response.error;
    return response.data;
  }
  async function getWeakPoints(limit, courseId) {
    await ensureIdentity();
    const response = await getClient().rpc("get_group_weak_points_scoped", {
      p_course_id: normalizedCourseId(courseId),
      p_limit: Math.max(1, Math.min(50, Number(limit) || 10))
    });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }
  async function getSubjectStats(courseId) {
    await ensureIdentity();
    const response = await getClient().rpc("get_group_subject_stats_scoped", { p_course_id: normalizedCourseId(courseId) });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }
  async function getDailyStats(days, courseId) {
    await ensureIdentity();
    const response = await getClient().rpc("get_group_daily_stats_scoped", {
      p_course_id: normalizedCourseId(courseId),
      p_days: Math.max(1, Math.min(90, Number(days) || 30))
    });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }
  async function getRecentActivity(limit, courseId) {
    await ensureIdentity();
    const response = await getClient().rpc("get_group_recent_activity_scoped", {
      p_course_id: normalizedCourseId(courseId),
      p_limit: Math.max(1, Math.min(100, Number(limit) || 25))
    });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }

  window.addEventListener("online", () => scheduleFlush(0));
  window.addEventListener("focus", () => scheduleFlush(0));
  window.addEventListener("pageshow", () => scheduleFlush(0));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) scheduleFlush(0); });

  window.collectiveSync = {
    ready: ensureIdentity().then(function () {
      console.info("[Collective sync] Anonymous connection ready.");
      window.dispatchEvent(new Event("collective-sync-ready"));
      scheduleFlush(0);
      return true;
    }).catch(function (error) {
      window.errorMonitor?.capture("supabase_sync_error", error?.name || "AuthError");
      console.warn("[Collective sync] Connection unavailable; local study still works.", error);
      return false;
    }),
    flush: flushOutbox,
    pendingCount: () => readOutbox().length,
    recordAnswer,
    recordSession,
    questionKey,
    canonicalQuestionId,
    getOverview,
    getWeakPoints,
    getSubjectStats,
    getDailyStats,
    getRecentActivity,
    setPlayerNickname,
    getPlayerNicknames,
    getPlayerStats,
    getPlayerAvatars,
    reportQuestion,
    reportClientError,
    getAdminClientErrors,
    getQuestionReports,
    invokePush: async function (action, payload) {
      await ensureIdentity();
      const response = await getClient().functions.invoke("push-notifications", { body: Object.assign({ action: action }, payload || {}) });
      if (response.error) throw response.error;
      return response.data;
    }
  };
  scheduleFlush(0);
})();