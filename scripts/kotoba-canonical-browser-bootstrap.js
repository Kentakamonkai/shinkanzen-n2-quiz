(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KOTOBA_CANONICAL_BROWSER_BOOTSTRAP = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const EXPECTED_BANK_COUNTS = Object.freeze([200, 240, 400, 606, 773, 240]);
  const EXPECTED_TOTAL_COUNT = 2459;
  let initializationPromise = null;

  function validateLoadedBanks(result) {
    if (!result || !Array.isArray(result.banks) || result.banks.length !== EXPECTED_BANK_COUNTS.length ||
        !(result.index instanceof Map)) {
      throw new TypeError("Canonical runtime returned an invalid bank result");
    }

    const bankCounts = result.banks.map(bank => Array.isArray(bank) ? bank.length : -1);
    for (let index = 0; index < EXPECTED_BANK_COUNTS.length; index++) {
      if (bankCounts[index] !== EXPECTED_BANK_COUNTS[index]) {
        throw new Error("Canonical bank " + (index + 1) + " expected " +
          EXPECTED_BANK_COUNTS[index] + " records, found " + bankCounts[index]);
      }
    }

    const totalCount = bankCounts.reduce((sum, count) => sum + count, 0);
    if (totalCount !== EXPECTED_TOTAL_COUNT || result.index.size !== EXPECTED_TOTAL_COUNT) {
      throw new Error("Canonical banks must contain exactly " + EXPECTED_TOTAL_COUNT +
        " records with globally unique IDs");
    }

    return Object.freeze({
      banks: result.banks,
      index: result.index,
      bankCounts: Object.freeze(bankCounts),
      totalCount
    });
  }

  function initializeCanonicalBanks(fetchImpl, paths) {
    if (initializationPromise) return initializationPromise;

    const runtime = root && root.KOTOBA_CANONICAL_RUNTIME;
    if (!runtime || typeof runtime.loadCanonicalBanks !== "function") {
      return Promise.reject(new Error("Canonical runtime is not available"));
    }

    const pending = Promise.resolve()
      .then(() => runtime.loadCanonicalBanks(fetchImpl, paths))
      .then(validateLoadedBanks);

    const sharedPromise = pending.catch(error => {
      if (initializationPromise === sharedPromise) initializationPromise = null;
      throw error;
    });
    initializationPromise = sharedPromise;
    return sharedPromise;
  }

  return Object.freeze({
    EXPECTED_BANK_COUNTS,
    EXPECTED_TOTAL_COUNT,
    initializeCanonicalBanks
  });
});
