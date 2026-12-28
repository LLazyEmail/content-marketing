# Sources: pr-rebase article

All facts in [`pr-rebase.md`](./pr-rebase.md) come from these files, PRs, issues and runs. Measured on 29 December 2026 (Kyiv time) at `LLazyEmail/pr-rebase` `main` = `d21107a` (`d21107a8e832694916967900df1aedb041fa0e50`).

## Repository

- Repo: https://github.com/LLazyEmail/pr-rebase (public, created 2026-12-27 11:48 Kyiv time)
- History: 8 commits on `main` (`git rev-list --count main`), 59 tracked files (`git ls-files | wc -l`)
  - `f4550c0` 2026-12-27 12:00 Kyiv, chore: bootstrap repository
  - `0924777` 2026-12-27 12:03 Kyiv, feat: extract auto-rebase and close-superseded into standalone repository (58 files, 5,623 insertions)
- Tags: `v1`, `v1.0.0` and `v.1.0.0` all resolve to commit `d21107a` (`git rev-parse <tag>^{commit}`)
- Releases: `v1.0.0` by github-actions[bot] at 2026-12-27 12:11 Kyiv; `v.1.0.0` by atherdon at 12:12 Kyiv: https://github.com/LLazyEmail/pr-rebase/releases
- No `AGENTS.md` in the repository
- Line counts (`wc -l`): `actions/auto-rebase/rebase.js` 690, `actions/auto-rebase/supersede.js` 257, `actions/close-superseded/close.js` 43, `scripts/gen-workflows.py` 458, `docs/auto-rebase.md` 479, `actions/auto-rebase/action.yml` 179

## Files quoted or described

- README (quick start, entry points table, input table with `list-skipped-conflicts` default `false` on line 97, token checklist): https://github.com/LLazyEmail/pr-rebase/blob/main/README.md
- Auto-rebase guide (mergeability retries, `behind`/`unstable`/`blocked`/`clean`, concurrency note, fork supersede steps, conflict types, generated files, `AUTO_REBASE_TOKEN` permissions, delegate-bot-rebase, close superseded, compare 404 fix): https://github.com/LLazyEmail/pr-rebase/blob/main/docs/auto-rebase.md
- Pinning and `RELEASE_PIN_TOKEN`: https://github.com/LLazyEmail/pr-rebase/blob/main/docs/pinning.md
- Naming and short-name aliases (check-name note): https://github.com/LLazyEmail/pr-rebase/blob/main/docs/naming.md
- Security policy: https://github.com/LLazyEmail/pr-rebase/blob/main/SECURITY.md
- Contributing and local checks: https://github.com/LLazyEmail/pr-rebase/blob/main/CONTRIBUTING.md
- Changelog (1.0.0 entry): https://github.com/LLazyEmail/pr-rebase/blob/main/CHANGELOG.md
- Short-name reusable workflow (21 inputs, `AUTO_REBASE_TOKEN` secret, `uses: ./.github/workflows/reusable-auto-rebase-prs.yml`): https://github.com/LLazyEmail/pr-rebase/blob/main/.github/workflows/reusable-auto-rebase.yml
- Long-name reusable workflow (concurrency `auto-rebase-${{ github.repository }}`, `cancel-in-progress: false`, `uses: LLazyEmail/pr-rebase/actions/auto-rebase@main`, `github-token: ${{ secrets.AUTO_REBASE_TOKEN || github.token }}`): https://github.com/LLazyEmail/pr-rebase/blob/main/.github/workflows/reusable-auto-rebase-prs.yml
- Close-superseded workflows: https://github.com/LLazyEmail/pr-rebase/blob/main/.github/workflows/reusable-close-superseded.yml and https://github.com/LLazyEmail/pr-rebase/blob/main/.github/workflows/reusable-close-superseded-prs.yml
- Tag release (pin step, warning when `RELEASE_PIN_TOKEN` is unset, floating major tag): https://github.com/LLazyEmail/pr-rebase/blob/main/.github/workflows/tag-release.yml
- Pin script: https://github.com/LLazyEmail/pr-rebase/blob/main/scripts/pin-release-refs.sh
- CI (yamllint 1.38.0, actionlint 1.7.12, Node 26): https://github.com/LLazyEmail/pr-rebase/blob/main/.github/workflows/ci.yml
- Core logic (`details`, `behindWhileFailing`, `compare`, `classifyConflicts`, `onlyAdded`, `gitSession`, `gitRebase`, `gitMerge`, `gitSquash`, `delegateBotRebase`, `failingChecks`, `run`): https://github.com/LLazyEmail/pr-rebase/blob/main/actions/auto-rebase/rebase.js
- Supersede flow (`supersedeGit`, `supersedeBody`, `supersedePr`, `commentSync`, `DEFAULT_SYNC_MESSAGE`): https://github.com/LLazyEmail/pr-rebase/blob/main/actions/auto-rebase/supersede.js
- Close superseded (`parseSuperseded`): https://github.com/LLazyEmail/pr-rebase/blob/main/actions/close-superseded/close.js
- Composite action inputs (24) and pinned `actions/github-script@3a2844b7e9c422d3c10d287c895573f7108da1b3 # v9.0.0`: https://github.com/LLazyEmail/pr-rebase/blob/main/actions/auto-rebase/action.yml
- Root Marketplace action: https://github.com/LLazyEmail/pr-rebase/blob/main/action.yml
- Manifest: https://github.com/LLazyEmail/pr-rebase/blob/main/workflows.manifest.yml
- Examples: https://github.com/LLazyEmail/pr-rebase/blob/main/examples/auto-rebase-prs.yml, https://github.com/LLazyEmail/pr-rebase/blob/main/examples/close-superseded-prs.yml
- PR hygiene skill: https://github.com/LLazyEmail/pr-rebase/blob/main/skills/pr-hygiene/SKILL.md
- Tests: 11 `tests/*.test.js` and 7 `tests/*.test.sh`, run by `tests/run-unit.sh`: https://github.com/LLazyEmail/pr-rebase/tree/main/tests

## Behaviour check

- `bash tests/run-unit.sh` on `main` at `d21107a` (Node 24 locally): every test file reported ok, including `root-action: ok (24 inputs, ...)`, `ok: reusable-auto-rebase -> reusable-auto-rebase-prs (21 inputs, 1 secrets)` and `pin-release-refs: ok`.
- `git grep 'pr-rebase/.*@' v1.0.0`: `reusable-auto-rebase-prs.yml` line 176 `actions/auto-rebase@main`; `reusable-close-superseded-prs.yml` line 27 `actions/close-superseded@main`.
- Secrets: repository Actions secrets API returns none for `pr-rebase`, `awesome-email-marketing`, `markdown-regex`, `template-runtime-display`, `content-marketing`, `awesome-newsletters`, `_trying_simple_tags`, `LLazyEmail/assemblya` and `LLazyEmail/fuck-ecoflow`; `gh api orgs/LLazyEmail/actions/secrets` returns `total_count: 0`. awesome-email-marketing environment `AUTO_REBASE_TOKEN` (created 2026-11-20) has 0 secrets and 0 variables. Secret values were not read.

## Pull requests and issues

- pr-rebase#1 extraction PR (links the DA plan; lists contents and next steps): https://github.com/LLazyEmail/pr-rebase/pull/1
- pr-rebase#2 Renovate config: https://github.com/LLazyEmail/pr-rebase/pull/2
- pr-rebase#4 release PR for v1.0.0: https://github.com/LLazyEmail/pr-rebase/pull/4
- pr-rebase#5 Configure RELEASE_PIN_TOKEN so release tags pin internal action refs instead of @main (open): https://github.com/LLazyEmail/pr-rebase/issues/5
- pr-rebase#3 Renovate Dependency Dashboard (open): https://github.com/LLazyEmail/pr-rebase/issues/3
- pr-rebase#6 docs: add next-cycle execution plan (open draft; caller rollout and decisions): https://github.com/LLazyEmail/pr-rebase/pull/6
- DA plan "Extract auto-rebase into a separate repository": https://github.com/LLazyEmail/documentation-actions/blob/main/docs/plans/auto-rebase-separate-repository.md
- DA#221 merged the plan, 2026-12-27 11:54 Kyiv: https://github.com/LLazyEmail/documentation-actions/pull/221
- awesome-email-marketing#587 ci: use LLazyEmail/pr-rebase@v1 for auto-rebase and close-superseded, merged 2026-12-27 12:23 Kyiv: https://github.com/LLazyEmail/awesome-email-marketing/pull/587
- content-marketing#217 chore: migrate auto-rebase to LLazyEmail/pr-rebase, merged 2026-12-27 13:19 Kyiv: https://github.com/LLazyEmail/content-marketing/pull/217
- Same migration merged in markdown-regex#490, awesome-newsletters#153, _trying_simple_tags#180, LLazyEmail/assemblya#80, LLazyEmail/fuck-ecoflow#60
- content-marketing#163, green run with a conflicting PR, 28 November 2026 (cited in `docs/auto-rebase.md`): https://github.com/LLazyEmail/content-marketing/pull/163

## Callers (default branch, `.github/workflows/auto-rebase-prs.yml`)

- awesome-email-marketing (`reusable-auto-rebase.yml@v1`, supersede on): https://github.com/LLazyEmail/awesome-email-marketing/blob/main/.github/workflows/auto-rebase-prs.yml
- awesome-email-marketing close-superseded caller: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/.github/workflows/close-superseded-prs.yml
- template-runtime-display (SHA pin `@d21107a8e832694916967900df1aedb041fa0e50 # v1.0.0`, added in `108a870` on 28 December 2026): https://github.com/LLazyEmail/template-runtime-display/blob/main/.github/workflows/auto-rebase-prs.yml
- markdown-regex: https://github.com/LLazyEmail/markdown-regex/blob/main/.github/workflows/auto-rebase-prs.yml
- _trying_simple_tags: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/.github/workflows/auto-rebase-prs.yml
- awesome-newsletters: https://github.com/LLazyEmail/awesome-newsletters/blob/main/.github/workflows/auto-rebase-prs.yml
- LLazyEmail/assemblya (long name): https://github.com/LLazyEmail/assemblya/blob/main/.github/workflows/auto-rebase-prs.yml
- LLazyEmail/fuck-ecoflow (long name): https://github.com/LLazyEmail/fuck-ecoflow/blob/main/.github/workflows/auto-rebase-prs.yml
- content-marketing (composite `actions/auto-rebase@v1`, `checks: read`, `statuses: read`): https://github.com/LLazyEmail/content-marketing/blob/main/.github/workflows/auto-rebase-prs.yml
- One private LLazyEmail repository calls `reusable-auto-rebase.yml@v1`; not linked here.
- atherdon/assemblya and atherdon/fuck-ecoflow still call `LLazyEmail/documentation-actions/.github/workflows/reusable-auto-rebase.yml@v2`

## Runs

- awesome-newsletters run 52323925364 (28 December 2026): `#152: Failed: refusing to allow a GitHub App to create or update workflow .github/workflows/auto-rebase-prs.yml without \`workflows\` permission`; the log also shows the line Uses: LLazyEmail/pr-rebase/.github/workflows/reusable-auto-rebase-prs.yml@refs/tags/v1 (d21107a8...) and the check name `rebase / call / auto-rebase`: https://github.com/LLazyEmail/awesome-newsletters/actions/runs/52323925364

## External references

- GITHUB_TOKEN does not trigger new workflow runs: https://docs.github.com/en/actions/concepts/security/github_token
- Concurrency groups keep one pending run: https://docs.github.com/en/actions/using-jobs/using-concurrency
- Update a pull request branch: https://docs.github.com/en/rest/pulls/pulls#update-a-pull-request-branch
