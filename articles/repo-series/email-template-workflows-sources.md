# Sources: email-template-workflows article

All facts in [`email-template-workflows.md`](./email-template-workflows.md) come from these files, PRs, issues and runs. Refreshed on 29 December 2026 (Kyiv time) at `main` = [`8d28a6748a1f899ca27ce82549e3286100960427`](https://github.com/LLazyEmail/email-template-workflows/commit/8d28a6748a1f899ca27ce82549e3286100960427) (21 December 2026, v3.1.1). The previous version was measured on 16 November 2026 at `main` = `7b1ab4df2fb9391fea155effcef1aaaadf3efead` (v3.1.0).

## Repository

- Repo: https://github.com/LLazyEmail/email-template-workflows
- Current commit: [`8d28a6748a1f899ca27ce82549e3286100960427`](https://github.com/LLazyEmail/email-template-workflows/commit/8d28a6748a1f899ca27ce82549e3286100960427), equal to tags `v3.1.1` and `v3`.
- First commit: 2026-09-13 (`Initial commit`, [`018d7b2`](https://github.com/LLazyEmail/email-template-workflows/commit/018d7b2abf8d9df962c925f0c9f72225be00a869)); 192 commits on `main` (previously 184); 63 tracked files.
- v3.0.0 (3 November 2026): [`e0b72de`](https://github.com/LLazyEmail/email-template-workflows/commit/e0b72de2619a01d2865febc1dcdc281be1c7da8e).
- Older major tags: `v1` = v1.5.0 = `fc218ef325bb85acc76fa7af084fc0a043f1f2cd` (9 October 2026); `v2` = v2.7.1 = `c8ee1c90e02f7c85fe2d67e50fd6bfe5fa1fc00d`.
- Releases: https://github.com/LLazyEmail/email-template-workflows/releases; current release: https://github.com/LLazyEmail/email-template-workflows/releases/tag/v3.1.1
- Changes since the previous version: https://github.com/LLazyEmail/email-template-workflows/compare/7b1ab4df2fb9391fea155effcef1aaaadf3efead...8d28a6748a1f899ca27ce82549e3286100960427 — 8 commits, 8 files, 404 insertions, 10 deletions.
- Sizes (`wc -l`): action.yml 388 lines with 38 inputs, 8 outputs and 12 steps; scripts/render.sh 445; scripts/detect-package-manager.sh 165; scripts/pr-comment.js 146; scripts/load-config.js 101; scripts/zip-artifact.sh 45; scripts/check-readme-toc.mjs 170; tests/check-action.py 275; tests/detect-package-manager.test.sh 166.
- Correction: the previous article and sources reported 47 inputs. Parsing `action.yml` as YAML gives 38 inputs, consistent with `tests/check-action.py`.

## Files quoted or described

- [`README.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/README.md) — description, modes, input and output reference, v3 upgrades
- [`action.yml`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/action.yml) — composite action, 12 steps, 38 inputs, 8 outputs
- [`CHANGELOG.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/CHANGELOG.md) — v3.1.1 and earlier releases, origin of release automation
- [`scripts/render.sh`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/scripts/render.sh) — pipeline, config loading, render modes, validation, errors, index and summary
- [`scripts/detect-package-manager.sh`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/scripts/detect-package-manager.sh) — package manager and cache resolution
- [`scripts/load-config.js`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/scripts/load-config.js) — 20 accepted config keys and precedence
- [`scripts/pr-comment.js`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/scripts/pr-comment.js) — markers, bot-only updates, 100-file limit, permission warnings
- [`scripts/zip-artifact.sh`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/scripts/zip-artifact.sh) — zip and Python fallback
- [`scripts/check-readme-toc.mjs`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/scripts/check-readme-toc.mjs) — report-only README table-of-contents checker
- [`scripts/changelog-check.sh`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/scripts/changelog-check.sh) — changelog fragment validation
- [`scripts/changelog-latest-version.sh`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/scripts/changelog-latest-version.sh) — reads newest changelog version
- [`scripts/changelog-section.sh`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/scripts/changelog-section.sh) — extracts release notes
- [`tests/check-action.py`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/tests/check-action.py) — static checks; action code allows @v1, @v2 and @v3
- [`tests/detect-package-manager.test.sh`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/tests/detect-package-manager.test.sh) — package manager tests
- [`tests/render.test.sh`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/tests/render.test.sh) — render tests
- [`tests/pr-comment.test.js`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/tests/pr-comment.test.js) — comment tests
- [`tests/changelog-entries.test.sh`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/tests/changelog-entries.test.sh) — changelog tests
- [`tests/tag-release.test.sh`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/tests/tag-release.test.sh) — release helper tests
- [`tests/readme-toc/check-readme-toc.test.mjs`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/tests/readme-toc/check-readme-toc.test.mjs) — table-of-contents tests
- [`tests/readme-toc/README.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/tests/readme-toc/README.md) — test commands and plan to enable --strict
- [`AGENTS.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/AGENTS.md) — agent guidance, stale version and default recommendations, changelog rules
- [`CONTRIBUTING.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/CONTRIBUTING.md) — contribution and local check instructions
- [`CLAUDE.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/CLAUDE.md) — points to AGENTS.md
- [`.github/copilot-instructions.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/.github/copilot-instructions.md) — short agent guidance, still recommends @v1
- [`docs/ai-agent-rules.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/docs/ai-agent-rules.md) — section 6b, mandatory changelog entries
- [`docs/agent-playbook.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/docs/agent-playbook.md) — setup playbook and troubleshooting table
- [`docs/keeping-consumers-up-to-date.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/docs/keeping-consumers-up-to-date.md) — consumer updates guide and consumer table
- [`docs/real-world-example.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/docs/real-world-example.md) — _playing_with_lit walkthrough
- [`docs/REPO-METADATA.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/docs/REPO-METADATA.md) — outdated repository metadata suggestions
- [`llms.txt`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/llms.txt) — short machine-oriented index
- [`examples/config.yml`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/examples/config.yml) — sample configuration
- [`renovate.json`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/renovate.json) — maintains the repository's own dependency pins
- [`.changelog/README.md`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/.changelog/README.md) — changelog fragment format
- [`.github/workflows/ci.yml`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/.github/workflows/ci.yml) — CI matrix and linters
- [`.github/workflows/fixture-render.yml`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/.github/workflows/fixture-render.yml) — end-to-end fixture jobs
- [`.github/workflows/render-email-template.yml`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/.github/workflows/render-email-template.yml) — action metadata check
- [`.github/workflows/readme-toc-check.yml`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/.github/workflows/readme-toc-check.yml) — README table-of-contents workflow
- [`.github/workflows/validate-changelog-entries.yml`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/.github/workflows/validate-changelog-entries.yml) — pull request changelog validation
- [`.github/workflows/release-changelog-pr.yml`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/.github/workflows/release-changelog-pr.yml) — release pull request creation
- [`.github/workflows/tag-release.yml`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/.github/workflows/tag-release.yml) — tag, release and major-tag publishing
- [`.github/workflows/release.yml`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/.github/workflows/release.yml) — major-tag update for manually published releases
- [`fixtures/consumer/build-equals.js`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/fixtures/consumer/build-equals.js) — consumer fixture
- [`fixtures/consumer/build-positional.js`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/fixtures/consumer/build-positional.js) — consumer fixture
- [`fixtures/consumer/build-env.js`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/fixtures/consumer/build-env.js) — consumer fixture
- [`fixtures/consumer/build-email.js`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/fixtures/consumer/build-email.js) — consumer fixture
- [`fixtures/consumer/render-all.js`](https://github.com/LLazyEmail/email-template-workflows/blob/8d28a6748a1f899ca27ce82549e3286100960427/fixtures/consumer/render-all.js) — consumer fixture
- [Fixture consumer](https://github.com/LLazyEmail/email-template-workflows/tree/8d28a6748a1f899ca27ce82549e3286100960427/fixtures/consumer)
- [Examples](https://github.com/LLazyEmail/email-template-workflows/tree/8d28a6748a1f899ca27ce82549e3286100960427/examples) — eight workflow examples and `examples/config.yml`

## Consumers and related repositories

- [LLazyEmail/render-template: `.github/workflows/sandbox.yml`](https://github.com/LLazyEmail/render-template/blob/5faa04424f6daab0c0e6311939ecccecefd2f6aa/.github/workflows/sandbox.yml) — SHA pin of v3.1.1
- [LLazyEmail/generate-template: `.github/workflows/sandbox.yml`](https://github.com/LLazyEmail/generate-template/blob/7d2e40f6f6af968354d8fe7bfb6dbc199fb2ca8b/.github/workflows/sandbox.yml) — SHA pin of v3.1.1
- [LLazyEmail/template-runtime-display: `.github/workflows/generate.yml`](https://github.com/LLazyEmail/template-runtime-display/blob/9eac4860991beafb9aac820213df468b6aa3f77c/.github/workflows/generate.yml) — SHA pin of v3.1.1; comment about restoring v2 defaults
- [LLazyEmail/template-runtime-display: `.github/workflows/auto-rebase-prs.yml`](https://github.com/LLazyEmail/template-runtime-display/blob/9eac4860991beafb9aac820213df468b6aa3f77c/.github/workflows/auto-rebase-prs.yml) — caller of pr-rebase
- [LLazyEmail/postmark-transactional-template-simple: `.github/workflows/generate-templates.yml`](https://github.com/LLazyEmail/postmark-transactional-template-simple/blob/35e35bd5715d6dfe7b4ff451ec94a65b95f93a3d/.github/workflows/generate-templates.yml) — floating @v3
- [LLazyEmail/_playing_with_lit: `.github/workflows/render-email-action.yml`](https://github.com/LLazyEmail/_playing_with_lit/blob/5dfc5a71c67cc14b7cf8b99c37e9cf5de6208309/.github/workflows/render-email-action.yml) — floating @v3; 15-template matrix with comments disabled
- [LLazyEmail/pr-rebase README](https://github.com/LLazyEmail/pr-rebase/blob/d21107a8e832694916967900df1aedb041fa0e50/README.md) at `d21107a8e832694916967900df1aedb041fa0e50` — extracted from documentation-actions; repository metadata gives its creation date as 27 December 2026.
- [LLazyEmail/documentation-actions](https://github.com/LLazyEmail/documentation-actions/tree/788fc9918b5a285df1e71ac93cc9f75e8f703b84) at `788fc9918b5a285df1e71ac93cc9f75e8f703b84`; its pull requests [#24](https://github.com/LLazyEmail/documentation-actions/pull/24) and [#27](https://github.com/LLazyEmail/documentation-actions/pull/27) are credited by this repository as the origin of its changelog and release automation.

## Pull requests and issues

- #6 shell on composite steps: https://github.com/LLazyEmail/email-template-workflows/pull/6
- #12 replace circular self-test: https://github.com/LLazyEmail/email-template-workflows/pull/12
- Issue #21 align render scripts with --input/--output: https://github.com/LLazyEmail/email-template-workflows/issues/21
- #25 make the action universal (126 assertions): https://github.com/LLazyEmail/email-template-workflows/pull/25
- #26 failing command's cause in the annotation: https://github.com/LLazyEmail/email-template-workflows/pull/26
- #31 cascade workflow added: https://github.com/LLazyEmail/email-template-workflows/pull/31
- Issue #32 cascade needs CASCADE_TOKEN: https://github.com/LLazyEmail/email-template-workflows/issues/32
- #36 .changelog fragments ported from documentation-actions: https://github.com/LLazyEmail/email-template-workflows/pull/36
- #39 tag-release on release PR merge: https://github.com/LLazyEmail/email-template-workflows/pull/39
- #51 v3 generic public API: https://github.com/LLazyEmail/email-template-workflows/pull/51
- #53 consumer-side updates, cascade removed: https://github.com/LLazyEmail/email-template-workflows/pull/53
- #55 report-only README table-of-contents check and mandatory changelog entries: https://github.com/LLazyEmail/email-template-workflows/pull/55
- #56 release v3.1.1: https://github.com/LLazyEmail/email-template-workflows/pull/56
- Earlier release PRs #40, #45, #48, #50, #52, #54: https://github.com/LLazyEmail/email-template-workflows/pull/40, https://github.com/LLazyEmail/email-template-workflows/pull/45, https://github.com/LLazyEmail/email-template-workflows/pull/48, https://github.com/LLazyEmail/email-template-workflows/pull/50, https://github.com/LLazyEmail/email-template-workflows/pull/52, https://github.com/LLazyEmail/email-template-workflows/pull/54
- Open PRs on 29 December 2026: none (https://github.com/LLazyEmail/email-template-workflows/pulls).
- Open issues on 29 December 2026: only the [Renovate Dependency Dashboard #4](https://github.com/LLazyEmail/email-template-workflows/issues/4).

## Runs

- Current `main` (8d28a6748a1f899ca27ce82549e3286100960427):
  - CI, 7 jobs successful: https://github.com/LLazyEmail/email-template-workflows/actions/runs/50760312200
  - Fixture render, 13 jobs successful: https://github.com/LLazyEmail/email-template-workflows/actions/runs/50760312319
  - Tag release: https://github.com/LLazyEmail/email-template-workflows/actions/runs/50760312294
  - Changelog release PR: https://github.com/LLazyEmail/email-template-workflows/actions/runs/50760312217
- README TOC check on the merge commit of #55 (`e77676bbb4516665ab426d657b9a81691d659aa6`): https://github.com/LLazyEmail/email-template-workflows/actions/runs/50759568870
- Earlier runs recorded on 16 November 2026:
  - Green CI on main: https://github.com/LLazyEmail/email-template-workflows/actions/runs/41645405262
  - Fixture render on main: https://github.com/LLazyEmail/email-template-workflows/actions/runs/41645405332
  - Tag release on main: https://github.com/LLazyEmail/email-template-workflows/actions/runs/41645405266

## Commands run

Local commands ran in a checkout of email-template-workflows on Linux, with Node.js v24.24.0 and bash 5.2.37, on 29 December 2026.

Git history and inventory:

```sh
git log -1 --format='%H %ci %s'
git rev-list --count HEAD
git ls-files
git ls-files -z | xargs -0 wc -l
git log --format='%h %ci %s' 7b1ab4d..HEAD
git diff --stat 7b1ab4d HEAD
git diff 7b1ab4d HEAD -- AGENTS.md docs .github/copilot-instructions.md
git rev-list --count v3.0.0
git rev-list --count 7b1ab4d..HEAD
git log --reverse --format='%H %ci %s'
for t in v1 v1.5.0 v2 v2.7.1 v3 v3.1.1 v3.0.0 v3.1.0; do echo "$t $(git rev-parse "$t^{commit}")"; done
git ls-remote origin main
git grep -n -E 'documentation-actions|pr-rebase'
grep -nE '@v[0-9]' -r AGENTS.md docs llms.txt README.md examples .github/copilot-instructions.md
grep -n -E 'ARTIFACT_NAME|ZIP_NAME|COMMENT_HEADING|inputs.artifact-name' action.yml
```

`action.yml` and `.github/workflows/fixture-render.yml` were also parsed with Python and PyYAML to count inputs, outputs, steps and jobs.

Tests and checks:

| Command | Result |
|---|---|
| `bash tests/detect-package-manager.test.sh` | 31 passed |
| `bash tests/render.test.sh` | 109 passed; Yarn skipped because it was not installed |
| `node tests/pr-comment.test.js` | 14 passed |
| `python3 tests/check-action.py` | all checks passed: 38 inputs, 23 pinned references, 28 YAML snippets, 20 config loader keys, 46 relative links |
| `bash tests/changelog-entries.test.sh` | passed |
| `bash tests/tag-release.test.sh` | passed |
| `bash scripts/changelog-check.sh` | passed; no pending fragments |
| `node scripts/check-readme-toc.mjs` | exit 0; 17 findings, 0 table-of-contents entries, 17 headings |
| `node scripts/check-readme-toc.mjs --strict` | exit 1; same 17 findings |
| `node --test tests/readme-toc/` | failed on Node 24 with `MODULE_NOT_FOUND` |
| `node --test tests/readme-toc/*.test.mjs` | 15 passed |

Configuration checks, using temporary files written for this review:

```sh
ARTIFACT_NAME=rendered node scripts/load-config.js /tmp/etw-logs/cfg/a.json
FAIL_FAST=true node scripts/load-config.js /tmp/etw-logs/cfg/b.json
node scripts/load-config.js /tmp/etw-logs/cfg/c.yml
cd fixtures/consumer
CONFIG=/tmp/etw-logs/cfg/d.json ARTIFACT_NAME=rendered GITHUB_STEP_SUMMARY=/tmp/etw-logs/summary bash ../../scripts/render.sh
```

- `a.json`: `{"artifact-name":"custom","artifact-directory":"x"}`. Output contained only `ARTIFACT_DIRECTORY='x'`.
- `b.json`: `{"fail-fast":false}`. Output was `FAIL_FAST='false'` even though the caller value was `true`.
- `c.yml`: `command: echo "#hello"`. Output was `COMMAND='echo "'`.
- `d.json`: `{"artifact-name":"custom","command":"node render-all.js","artifact-directory":"generated"}`. Two files rendered; the job summary named the artifact `rendered`.

GitHub CLI (equivalent remote reads supplied the consumer, workflow and related-repository files):

```sh
gh release list -R LLazyEmail/email-template-workflows -L 30
gh repo view LLazyEmail/email-template-workflows --json visibility,defaultBranchRef,isArchived,description,url
gh pr list -R LLazyEmail/email-template-workflows --state open --limit 100
gh issue list -R LLazyEmail/email-template-workflows --state open --limit 100
gh pr list -R LLazyEmail/email-template-workflows --state all -L 100
gh issue view 4 -R LLazyEmail/email-template-workflows --json author
gh api repos/LLazyEmail/email-template-workflows/issues/55
gh run list -R LLazyEmail/email-template-workflows --commit 8d28a6748a1f899ca27ce82549e3286100960427 --limit 30
gh run list -R LLazyEmail/email-template-workflows --workflow readme-toc-check.yml -L 5
gh run view 50760312200 -R LLazyEmail/email-template-workflows --json jobs
gh run view 50760312319 -R LLazyEmail/email-template-workflows --json jobs
gh api repos/LLazyEmail/render-template/contents/.github/workflows
gh api repos/LLazyEmail/template-runtime-display/contents/.github/workflows/generate.yml -H 'Accept: application/vnd.github.raw'
gh api repos/LLazyEmail/render-template/commits/main
gh api repos/LLazyEmail/pr-rebase
gh api repos/LLazyEmail/pr-rebase/readme -H 'Accept: application/vnd.github.raw'
gh api repos/LLazyEmail/pr-rebase/commits/main
gh api repos/LLazyEmail/documentation-actions/commits/main
```

The contents and commit API calls were repeated for each consumer listed above, and the issue API call was repeated for each historical pull request listed above.

Checks in content-marketing:

```sh
node --test scripts/test/*.test.mjs
node scripts/check-markdown-links.mjs --strict --check-anchors
wc -w articles/repo-series/email-template-workflows.md
```
