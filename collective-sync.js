"use strict";
(function () {
  const SUPABASE_URL = "https://zrrglzpbuyujvqgvtvah.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_YE71lg8R4RQqeh3UmbWSNQ_s2D7fqpe";

  let client = null;
  let identityPromise = null;
  let lastNickname = null;

  function getClient() {
    if (client) return client;
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      throw new Error("Supabase client library did not load.");
    }
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false
      }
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
      if (!created.data || !created.data.session) {
        throw new Error("Anonymous sign-in did not return a session.");
      }
      return created.data.session;
    })().catch(function (error) {
      identityPromise = null;
      throw error;
    });
    return identityPromise;
  }

  function questionKey(question, subjectId) {
    const source = question && question._sourceSubject
      ? question._sourceSubject
      : (String(subjectId || "").startsWith("theme-betsu-")
          ? String(subjectId)
          : (question && (/^w[1-3]d[1-6]_/.test(question.id || "") || Number.isInteger(question.week))
              ? "vocabulary"
              : "grammar"));
    const id = question && question._sourceSubject && String(question._sourceSubject).startsWith("theme-betsu-")
      ? String(question.term || question.grammar || question.kanji || question.prompt || question.id || "unknown")
      : (question && question.id ? String(question.id) : String((question && (question.grammar || question.term)) || "unknown"));
    return source + ":" + id.slice(0, 180);
  }

  function answerSubjectId(question, sessionSubjectId) {
    const source = String(question && question._sourceSubject || "");
    if (source === "grammar") return "grammar-n2";
    if (["n3-grammar", "vocabulary", "kanji"].includes(source) || source.startsWith("theme-betsu-")) return source;
    return String(sessionSubjectId || "grammar-n2");
  }

  async function recordAnswer(question, selected, quizState) {
    try {
      if (!question || !quizState || !quizState.sessionId || !quizState.subjectId) return;
      const session = await ensureIdentity();
      const correctIndex = Number(question.answer);
      const subjectId = answerSubjectId(question, quizState.subjectId);
      const selectedIndex = Number(selected);
      const isCorrect = selectedIndex >= 0 && selectedIndex === correctIndex;
      const result = await getClient().rpc("record_group_answer", {
        p_session_id: String(quizState.sessionId),
        p_question_key: questionKey(question, quizState.subjectId),
        p_subject_id: subjectId,
        p_is_correct: isCorrect
      });
      if (result.error) throw result.error;
      return true;
    } catch (error) {
      console.warn("[Collective sync] Answer was kept locally; cloud sync failed.", error);
      return false;
    }
  }

  async function recordSession(quizState, result) {
    try {
      if (!quizState || !quizState.sessionId || !quizState.subjectId || !result) return;
      await ensureIdentity();
      const total = Math.max(0, Number(result.answered) || 0);
      const correct = Math.max(0, Math.min(total, Number(result.score) || 0));
      const saved = await getClient().rpc("record_group_session", {
        p_session_id: String(quizState.sessionId),
        p_subject_id: String(quizState.subjectId),
        p_total_questions: total,
        p_correct_answers: correct
      });
      if (saved.error) throw saved.error;
      return true;
    } catch (error) {
      console.warn("[Collective sync] Session was kept locally; cloud sync failed.", error);
      return false;
    }
  }

  async function setPlayerNickname(nickname) {
    const clean = String(nickname || "").trim().slice(0, 18);
    if (!clean || clean === lastNickname) return true;
    try {
      await ensureIdentity();
      const response = await getClient().rpc("set_player_nickname", { p_nickname: clean });
      if (response.error) throw response.error;
      lastNickname = clean;
      return true;
    } catch (error) {
      console.warn("[Collective sync] Nickname was not synced.", error);
      return false;
    }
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

  async function getPlayerStats(adminCode) {
    await ensureIdentity();
    const response = await getClient().rpc("get_admin_player_stats", { p_admin_code: String(adminCode || "") });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }

  async function getOverview() {
    await ensureIdentity();
    const response = await getClient().rpc("get_group_overview");
    if (response.error) throw response.error;
    return response.data;
  }

  async function getWeakPoints(limit) {
    await ensureIdentity();
    const response = await getClient().rpc("get_group_weak_points", {
      p_limit: Math.max(1, Math.min(50, Number(limit) || 10))
    });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }

  async function getSubjectStats() {
    await ensureIdentity();
    const response = await getClient().rpc("get_group_subject_stats");
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }
  async function getDailyStats(days) {
    await ensureIdentity();
    const response = await getClient().rpc("get_group_daily_stats", { p_days: Math.max(1,Math.min(90,Number(days)||30)) });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }
  async function getRecentActivity(limit) {
    await ensureIdentity();
    const response = await getClient().rpc("get_group_recent_activity", { p_limit: Math.max(1,Math.min(100,Number(limit)||25)) });
    if (response.error) throw response.error;
    return Array.isArray(response.data) ? response.data : [];
  }
  window.collectiveSync = {
    ready: ensureIdentity().then(function () {
      console.info("[Collective sync] Anonymous connection ready.");
      window.dispatchEvent(new Event("collective-sync-ready"));
      return true;
    }).catch(function (error) {
      console.warn("[Collective sync] Connection unavailable; local study still works.", error);
      return false;
    }),
    recordAnswer: recordAnswer,
    recordSession: recordSession,
    getOverview: getOverview,
    getWeakPoints: getWeakPoints,
    getSubjectStats: getSubjectStats,
    getDailyStats: getDailyStats,
    getRecentActivity: getRecentActivity,
    setPlayerNickname: setPlayerNickname,
    getPlayerNicknames: getPlayerNicknames,
    getPlayerStats: getPlayerStats,
    reportQuestion: reportQuestion,
    getQuestionReports: getQuestionReports,
    invokePush: async function (action, payload) {
      await ensureIdentity();
      const response = await getClient().functions.invoke("push-notifications", { body: Object.assign({ action: action }, payload || {}) });
      if (response.error) throw response.error;
      return response.data;
    }
  };
})();
