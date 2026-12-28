# Next-cycle execution plan

Snapshot taken on 29 December 2026 (Europe/Kyiv) against `main` at `4d5299b`. This is a proposal for Arthur to approve; nothing below has been executed.

## 1. Current state snapshot

### Repository and CI

- The default branch is `main`. This is a public Markdown content repository. There is no `package.json`; the checks are zero-dependency Node.js scripts documented in [scripts/README.md](../../scripts/README.md).
- Two workflows are registered and active:
  - [`.github/workflows/script-tests.yml`](../../.github/workflows/script-tests.yml) runs on every pull request and on pushes to `main`, using Node 24. It runs `node --test scripts/test/*.test.mjs` and then `node scripts/check-markdown-links.mjs`. The link check is still in report mode, which prints broken links without failing the build.
  - [`.github/workflows/auto-rebase-prs.yml`](../../.github/workflows/auto-rebase-prs.yml) runs every 6 hours (`0 */6 * * *`) and on manual dispatch.
- The latest runs of both workflows succeeded. Locally, all 22 script tests pass. The link checker, run once with `--strict` and once with `--check-anchors`, scanned 326 Markdown files and 395 relative links and found 0 broken links. It also listed 8 bare-domain links without a URI scheme, which it treats as external and does not count as broken.
- `main` has no active branch rules and no branch protection.

### Auto-rebase

- Since [#217](https://github.com/LLazyEmail/content-marketing/pull/217) (merged 27 December 2026), the auto-rebase workflow uses the composite action `LLazyEmail/pr-rebase/actions/auto-rebase@v1`. LLazyEmail repositories standardize on `LLazyEmail/pr-rebase/.github/workflows/reusable-auto-rebase.yml`, which the [pr-rebase README](https://github.com/LLazyEmail/pr-rebase) recommends for scheduled sweeps. This repository does not call that reusable workflow yet.
- Current settings: `comment-on-update: true`, `conflict-label: has-conflicts`, `fail-on-skipped-conflicts: true`, `report-failing-checks: true`, and `failing-checks-label: checks-failing`. Conflict rebasing, merge fallback, and fork-PR superseding are not enabled.
- The workflow explicitly passes `secrets.GITHUB_TOKEN`. [#173](https://github.com/LLazyEmail/content-marketing/issues/173) remains open as a reminder to add `AUTO_REBASE_TOKEN`, so that bot-updated branches re-trigger pull request CI. GitHub currently lists no repository secrets and no organization secrets for this repository.
- Switching needs care: the reusable workflow's description says it cannot request `checks: read` and `statuses: read`. Without `AUTO_REBASE_TOKEN`, it falls back to GitHub's `mergeable_state` instead of naming failing checks. The current composite action reads those names with `GITHUB_TOKEN`.

### Stale documentation

- [README.md](../../README.md) still links the shared auto-rebase action to `documentation-actions/actions/auto-rebase`, and says the full published list will be in `published/index.md` "once that PR is merged", although that file exists.
- [AGENTS.md](../../AGENTS.md) calls the auto-rebase workflow "the only workflow" and says there is no test suite and that a PR may show no checks.
- Both `script-tests.yml` and `scripts/README.md` say to switch to `--strict` after [#215](https://github.com/LLazyEmail/content-marketing/pull/215). #215 merged on 27 December 2026.

### Article-series tracking issue

- [#111](https://github.com/LLazyEmail/content-marketing/issues/111), "Repo article series: status & publishing plan", is open and was last updated on 17 November 2026. All 39 of its task-list checkboxes are unchecked. It still says none of the articles or the index is merged.
- In fact, all 15 public article PRs (#96–#109 and #112) and the index PR (#110) merged on 18 November 2026. [`articles/repo-series/`](../../articles/repo-series/README.md) contains those 15 articles, 15 companion `*-sources.md` files, and the index.
- The series index is also dated 17 November 2026 and still describes every article as an open draft PR.
- 13 articles have `status: draft`, `platform: dev.to, HackerNoon`, and `target_date: TBD`. The `assemblya` and `fuck-ecoflow` articles have no `status`, `platform`, or `target_date`, and their `series` value is `"How my repositories work"` rather than `repo-series`.
- [`planning/content-calendar.md`](../../planning/content-calendar.md) has no repo-series entries, and [`published/index.md`](../../published/index.md) lists none of the series articles. [`planning/submission-log.md`](../../planning/submission-log.md) is empty.
- Publishing conditions:
  - **.github:** [LLazyEmail/.github#4](https://github.com/LLazyEmail/.github/pull/4) merged on 16 November 2026, so this condition is met. The [.github article](../../articles/repo-series/dot-github.md) still describes that PR's changes as proposed, and its sources file calls it a draft.
  - **documentation:** [documentation #388](https://github.com/LLazyEmail/documentation/issues/388), tracking rotation of the exposed Indie Hackers and DEV passwords, is still open. Keep this article on hold.
  - **v-school:** [v-school #24](https://github.com/LLazyEmail/v-school/pull/24) merged into the private v-school repository on 21 November 2026. The article is not in this public repository and still needs Arthur's approval before any move or publication.
- A comment on #111 notes that the markdown-to-email article presents `npm test` as a working command, while [markdown-to-email #1587](https://github.com/LLazyEmail/markdown-to-email/issues/1587) records that this command is broken.

### Other open issues

There are 26 open issues in total.

- #111 (article series) and #173 (auto-rebase token), covered above.
- #191 lists LinkedIn posts that need text. Merged PR #202 converted it into [`LI/needs-text.md`](../../LI/needs-text.md), which says the issue is closed, but #191 is still open.
- #40–#48 are LinkedIn and Ukraine-support content notes.
- #4, #16, #17, #19, #21, #23, #27, #29, and #32–#36 are older article and publishing notes from 2022–2023. #18 is about time logs and payments.

## 2. Open PR and un-PR'd branch audit

| Item | Finding |
| --- | --- |
| Open PRs | None. There are no open PR checks or mergeability states to report. |
| File overlap | None. `docs/plans/next-cycle-execution-plan.md` did not exist on `main`, and no open PR modifies it. |
| Remote branches | Only `main`, confirmed with `git branch -r` and `git ls-remote --heads origin`. There are no un-PR'd feature branches. |
| Recent history | #215 (broken image links and articles index), #216 (link checker and script tests), #217 (auto-rebase migration), #218, and #219 (two LinkedIn post folders) all merged on 27 December 2026. |

**Recommended merge order:** merge this plan PR first, once Arthur approves it. Then follow the milestones below. Recheck open PRs before starting each milestone.

## 3. Next-cycle execution milestones

Open every PR as a draft and require green `script-tests` before marking it ready. Preserve existing content: extend or annotate older documentation rather than deleting it. PRs listed in the same group can run in parallel because their files do not overlap; later PRs that reuse a file wait for the earlier one.

### Milestone 1: clear the PR queue

1. Merge this plan after approval. No existing PR backlog needs clearing.
2. Without a code PR, update #111 with the merged state of #96–#110 and #112, the merged v-school #24, and the current publishing conditions. Keep #111 open to track publishing.
3. Ask Arthur whether to close #191, since its content now lives in `LI/needs-text.md`. Leave the other content issues open.

### Milestone 2: CI, link-check, and auto-rebase hygiene

Two parallel PRs:

1. **Strict link checking.** Change `.github/workflows/script-tests.yml` to run `node scripts/check-markdown-links.mjs --strict`, and update `scripts/README.md`. Rerun the strict check immediately before opening the PR. Leave anchor checking optional at first; consider adding `--check-anchors` only after another local run confirms it is clean.
2. **Auto-rebase migration.** Replace the composite-action job in `.github/workflows/auto-rebase-prs.yml` with a call to `LLazyEmail/pr-rebase/.github/workflows/reusable-auto-rebase.yml@v1`, preserving the schedule, manual dispatch, and current reporting inputs. Wait until `AUTO_REBASE_TOKEN` exists so failing-check names are still reported; if Arthur prefers to migrate sooner, accept the documented fallback. Keep conflict rebasing and force-pushing disabled. After merging, run the workflow manually and check its summary.

Then one sequential PR:

3. **CI documentation.** After the two PRs above merge (or after the strict-link PR, if auto-rebase is waiting on the token), annotate `README.md`, `AGENTS.md`, and `CONTRIBUTING.md` with the workflows and commands that are actually in use. Grouping these three guides avoids overlapping documentation edits later.

### Milestone 3: organize the "how it works" series

Two parallel PRs, also independent of Milestone 2:

1. **Refresh the series index.** In `articles/repo-series/README.md`, add a dated status update recording that all 15 public articles and the index are merged, that the articles remain unpublished drafts, and that v-school #24 merged privately. Record the current publishing conditions.
2. **Add the series to the calendar.** In `planning/content-calendar.md`, add the 15 public articles in the publishing order from #111, with status `draft` and no fixed dates until Arthur chooses a cadence.

Then one PR:

3. **Normalize the two fork articles' metadata.** Add `status`, `platform`, and `target_date` to `articles/repo-series/assemblya.md` and `articles/repo-series/fuck-ecoflow.md`, and annotate the difference in their `series` values in the PR description. Do not change the article text. This can run in parallel with the two PRs above.

### Milestone 4: prepare and publish articles

Follow the order in #111:

1. .github
2. documentation-actions
3. awesome-email-marketing
4. awesome-newsletters
5. documentation
6. markdown-to-email
7. markdown-regex
8. markup-generator
9. render-template
10. template-runtime-display
11. generate-template
12. email-template-workflows
13. email-template-editor-reactjs
14. assemblya
15. fuck-ecoflow

For each article:

1. Open one preparation PR touching only `articles/repo-series/<repo>.md` and its `<repo>-sources.md` (the .github article is `dot-github`). Recheck changing numbers, update the measurement date, and set the article to `ready` after review. For .github, update the wording about the now-merged PR #4. For markdown-to-email, recheck `npm test`. For email-template-editor-reactjs, recheck the mid-November snapshot. Wait for the metadata PR before editing assemblya or fuck-ecoflow.
2. Submit to dev.to or HackerNoon only after Arthur approves that submission, replacing relative links between articles with published URLs in the submitted copy.
3. After publication, open one tracking PR that sets the article to `published` and records the date and URL in `articles/repo-series/README.md`, `planning/content-calendar.md`, and `published/index.md`. Run these tracking PRs one at a time, and only after the corresponding Milestone 3 PRs have merged. Then update #111.

Hold the documentation article until documentation #388 is resolved or Arthur confirms the passwords were rotated. If the other articles should continue while it is held, publish the next article and return to documentation afterward. Keep v-school in its private repository.

### Milestone 5: optional follow-ups

- After the first articles are published, review the per-repository follow-up issues listed in #111 and update that issue's checklist. Do not close those issues without checking their current state.
- The series index names generate-template-server, amazon-ses-service, and react-email-letter-components as candidates for future articles. Defer new articles until the existing 15 are scheduled.
- Review the older publishing issues (#19, #29, #36, and the others listed above) separately. If any material is moved, archive it and update the indexes that point to it.

## 4. Open decisions for Arthur

1. Should CI switch to strict link checking now that the strict check finds no broken links?
2. Should auto-rebase move to `LLazyEmail/pr-rebase/.github/workflows/reusable-auto-rebase.yml`, waiting until `AUTO_REBASE_TOKEN` is added so failing-check reporting keeps its current detail?
3. Should we prepare and publish the series in the order recorded in #111, starting with .github, while holding documentation until the password rotation is confirmed?
4. If the documentation article is still blocked when its turn comes, should the remaining articles continue without it?
5. Should the v-school article remain private?

A single reply of yes or no to each question is enough to start the cycle.
