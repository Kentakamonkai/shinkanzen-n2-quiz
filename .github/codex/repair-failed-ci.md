# CI self-heal agent instructions

Used only for failed audits from owner-authored PRs.

- Diagnose the actual failed check using workflow logs and repository code.
- Make the smallest targeted repair on the exact PR branch.
- Never disable, skip, weaken, or bypass an audit or test.
- Never modify workflow files, this prompt, or dependency manifests.
- Run npm test and npm run test:visual after each attempted repair.
- Stop after at most three repair attempts.
- Never merge, create another PR, or touch another branch.
- Report root cause, changed files, observed test results, and unresolved issues honestly.
