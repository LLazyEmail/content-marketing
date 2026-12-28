# Sources: documentation-actions article

All facts in [`documentation-actions.md`](./documentation-actions.md) come from these files, PRs and runs. Current numbers were measured on 29 December 2026 (Kyiv time) at `main` = [`788fc99`](https://github.com/LLazyEmail/documentation-actions/commit/788fc9918b5a285df1e71ac93cc9f75e8f703b84). Historical adoption events and the original 390-to-zero link-check run come from the first version of the article, written on 16 November 2026 (Kyiv time) at `main` = `7a82c42`.

## Repository

- Repo: https://github.com/LLazyEmail/documentation-actions
- First commit: 2026-10-29 (`f2fd6c1 Initial commit`). History: `git log --reverse`
- Counts: 450 commits (`git rev-list --count HEAD`), 73 tags (`git tag`: v1.0.0 through v2.21.1 plus `v1` and `v2`), 42 files in `.github/workflows/` (35 reusable, 7 internal), 13 dirs in `actions/`, 26 files in `examples/`, 13 short-name aliases
- Release: [v2.21.1](https://github.com/LLazyEmail/documentation-actions/releases/tag/v2.21.1), published 29 December 2026, 00:06 Kyiv time. `v2.21.1` and `v2` both point to `788fc99`. Frozen `v1` points to v1.18.1 (`1e453ce`)
- Release pinning: `RELEASE_PIN_TOKEN` is not set. The [v2.21.1 tag release run](https://github.com/LLazyEmail/documentation-actions/actions/runs/52395612113) warned about this and ran a dry run. `bash scripts/pin-release-refs.sh --check` reports 22 internal `@main` references in 15 files; `git grep` shows the same 22 at `v2.21.1`, `v2` and `main`
- Tests: `bash tests/run-unit.sh` passed all 37 test files at `788fc99` (22 `tests/*.test.sh`, 15 `tests/*.test.js`)
- DA auto-rebase size (`wc -l`): 201 lines in `reusable-auto-rebase-prs.yml`, 179 in `actions/auto-rebase/action.yml`, 690 in `actions/auto-rebase/rebase.js`, 257 in `actions/auto-rebase/supersede.js` (947 together). `reusable-changelog.yml`: 73 lines
- Public callers, from default-branch `.github/workflows/` files in the LLazyEmail and atherdon public repositories: awesome-email-marketing (`5c882af`), awesome-newsletters (`0cc002d`), documentation (`e09928c`), free-email-templates-to-try (`9bdcc0b`), LLazyEmail/assemblya (`488e29e`), LLazyEmail/fuck-ecoflow (`bde36c9`), atherdon/assemblya (`c356456`), atherdon/fuck-ecoflow (`a622077`)
- aem callers: 17 workflow files, 452 lines; deploy `deploy.yml` 61 lines; 13 DA callers pinned to `@v2.20.1`. Quoted caller: https://github.com/LLazyEmail/awesome-email-marketing/blob/5c882af146194292920e28ce10f93e33bc5c0433/.github/workflows/changelog.yml
- Other caller refs: awesome-newsletters, documentation, atherdon/assemblya and atherdon/fuck-ecoflow use `@v2`; free-email-templates-to-try uses `@v1`. aem link check: `docusaurus-root`, `config-file` and `update-existing-issue`: https://github.com/LLazyEmail/awesome-email-marketing/blob/5c882af146194292920e28ce10f93e33bc5c0433/.github/workflows/link-check.yml
- assemblya Node version: `.nvmrc` (26.14.0) and `node-version: '26'`: https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/test-deploy.yml

## December 2026 auto-rebase migration

- pr-rebase, extracted from DA on 27 December 2026: https://github.com/LLazyEmail/pr-rebase/tree/d21107a8e832694916967900df1aedb041fa0e50 and release [v1.0.0](https://github.com/LLazyEmail/pr-rebase/releases/tag/v1.0.0)
- Extraction plan in DA: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/docs/plans/auto-rebase-separate-repository.md
- LLazyEmail auto-rebase callers now use pr-rebase: awesome-email-marketing, awesome-newsletters, markdown-regex, content-marketing, template-runtime-display (full SHA), _trying_simple_tags, LLazyEmail/assemblya and LLazyEmail/fuck-ecoflow
- Remaining public auto-rebase callers of `documentation-actions/.github/workflows/reusable-auto-rebase.yml@v2`: https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/auto-rebase-prs.yml and https://github.com/atherdon/fuck-ecoflow/blob/a6220770242f7d7201ee4cbbec1cc3711f435daf/.github/workflows/auto-rebase-prs.yml

## Files quoted or described

- Architecture: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/docs/architecture.md
- Naming / v2 plan: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/docs/naming.md
- Changelog fragments: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.changelog/README.md
- CHANGELOG (v1.18.0 through v2.21.1): https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/CHANGELOG.md
- Release PR workflow: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/release-changelog-pr.yml
- Tag release (GITHUB_TOKEN comment): https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/tag-release.yml
- Auto-rebase logic: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/actions/auto-rebase/rebase.js
- Lychee composite: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/actions/lychee-link-check/action.yml
- Reusable link check: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/reusable-link-check.yml
- Docusaurus skill: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/skills/docusaurus-docs-site/SKILL.md
- Troubleshooting: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/docs/troubleshooting.md
- Repository overview and workflow options: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/README.md
- Agent guide: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/AGENTS.md
- Pinning and per-release pinning: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/docs/pinning.md
- Release pinning script: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/scripts/pin-release-refs.sh
- Workflow generation: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/scripts/gen-workflows.py
- Workflow manifest: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/workflows.manifest.yml
- Docs suite: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/docs/docs-suite.md
- Changelog workflow: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/reusable-changelog.yml
- git-push-retry: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/actions/git-push-retry/action.yml
- Fork PR supersede logic: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/actions/auto-rebase/supersede.js
- Closing superseded PRs: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/actions/close-superseded/close.js
- Docs sync feedback: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/docs/actions/docs-sync-feedback.md
- Changelog validation: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/validate-changelog-entries.yml
- Unit test runner: https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/tests/run-unit.sh
- CI (actionlint, yamllint, unit tests): https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/ci.yml

## Pull requests and issues

- DA#109: quiet scheduled sweeps, status-report 404 fix: https://github.com/LLazyEmail/documentation-actions/pull/109
- DA#137: auto-rebase `unstable`/`blocked` + behind (released as v2.0.1): https://github.com/LLazyEmail/documentation-actions/pull/137
- DA#139: opt-in `update-existing-issue` for lychee (merged, v2.1.0): https://github.com/LLazyEmail/documentation-actions/pull/139
- DA#140: troubleshooting rows (merged): https://github.com/LLazyEmail/documentation-actions/pull/140
- DA#141: skill gaps (merged): https://github.com/LLazyEmail/documentation-actions/pull/141
- DA#47: roadmap (open): https://github.com/LLazyEmail/documentation-actions/issues/47
- aem#362–#370: adoption PRs, one per caller: https://github.com/LLazyEmail/awesome-email-marketing/pull/362 … /pull/370
- aem#396: inline Pages deploy restored after `startup_failure`: https://github.com/LLazyEmail/awesome-email-marketing/pull/396
- aem#408: five hygiene workflows to DA, +10/−69: https://github.com/LLazyEmail/awesome-email-marketing/pull/408
- aem#426: auto-changelog 2.7.0 unsafe `output`: https://github.com/LLazyEmail/awesome-email-marketing/pull/426
- aem#587: switch auto-rebase and close-superseded to pr-rebase (27 December 2026): https://github.com/LLazyEmail/awesome-email-marketing/pull/587
- aem#427: lychee Docusaurus local links, `$GITHUB_WORKSPACE`, `.lychee.toml`: https://github.com/LLazyEmail/awesome-email-marketing/pull/427

## External references

- GitHub reusable workflows: https://docs.github.com/en/actions/sharing-automations/reusing-workflows
- GITHUB_TOKEN does not trigger new workflow runs: https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication
- auto-changelog advisory GHSA-xpvr-2hvx-m8q4 (named in auto-changelog 2.7.0 `src/options.js`)
- lychee CLI (`--root-dir`, `--fallback-extensions`, `--index-files`, default config `lychee.toml`): https://github.com/lycheeverse/lychee
- dottics/actions-changelog: https://github.com/dottics/actions-changelog
