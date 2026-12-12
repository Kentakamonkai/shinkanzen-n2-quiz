"use strict";

(function (root) {
  function shouldIncludeAccuracyTrendSession(result) {
    const answered = Number(result && result.answered) || 0;
    const correct = Number(result && result.score) || 0;
    return answered > 9 || correct > 0;
  }

  const api = { shouldIncludeAccuracyTrendSession };
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.ProgressChartUtils = api;
})(typeof window !== "undefined" ? window : globalThis);
