# Emergency rollback procedure

This repository is published through GitHub Pages. The rollback workflow creates a **revert pull request**; it never pushes a revert directly to `main` and never changes production Supabase data.

## Use the rollback workflow

1. Open the repository's **Actions** tab and select **Emergency rollback PR**.
2. Choose **Run workflow** with the branch set to `main`.
3. Enter the full 40-character SHA of the commit on `main` that should be reverted. Use the commit history to identify the exact change; do not guess a SHA.
4. The workflow verifies that the commit exists and is an ancestor of `main`, creates a revert commit, and runs `npm test` plus the full Playwright browser/responsive audit.
5. If those tests pass, it pushes a rollback branch, opens a **draft** pull request, and dispatches the standard quality gate and visual audit on that branch.
6. Review the revert diff and wait for both dispatched checks to succeed. Then mark the PR ready and merge it using the repository's normal protections. GitHub Pages deploys the new `main` revision after the merge.

For a merge commit, the workflow reverts against first parent (`-m 1)), which keeps the mainline history. If the revert conflicts or produces no changes, the workflow stops instead of forcing a rollback.

## Important limits

- This is a controlled, human-reviewed source rollback—not an automatic production rollback.
- A failed test prevents the workflow from opening the rollback PR.
- Reverting source code does not restore database state, Supabase rows, secrets, external services, or user browser storage.
- Never use this workflow to undo a Supabase migration or delete/restore learner data. Those require a separate, reviewed data-recovery plan.
- A successful CI run is not a substitute for checking the deployed public site after merge.
