# Sources: hn-email-template article

All facts in [`hn-email-template.md`](./hn-email-template.md) come from these files, PRs, issues and runs. Measured on 29 December 2026 (Kyiv time) at hn_email_template `main` = `f6f522ca` (merge of #368, 29 November 2026).

## Repository

- Repo: https://github.com/LLazyEmail/hn_email_template (public, default branch `main`)
- First commits: 2021-11-09 (`85dac43c Initial commit`, `8165d463 moving template here`)
- Size of history: 1,021 commits on `main` (`git rev-list --count HEAD`); 316 pull requests and 58 issues, all states (`gh pr list --state all`, `gh issue list --state all`); 23 tags
- Releases, latest "3.8" (2022-07-22): https://github.com/LLazyEmail/hn_email_template/releases
- Line counts (`wc -l`): `scripts/generate-template.js` 188, `scripts/hn-parts.js` 140, `scripts/hn-blocks.js` 48, `scripts/generate-template.test.js` 43, `README.md` 938, `AGENTS.md` 88, `CONTRIBUTING.md` 48, `content/content2.js` 71, `archive/legacy/Work/src/content-from-markdown.html` 270; 173 tracked files under `archive/`
- Local verification on Node 24.24.0: `scripts/` `npm test` 3/3 passed; `sub-modules/Typography` 114/114 tests (27 snapshots), `innerComponents` 43/43, `Miscellaneous` 33/33, lint and build clean in all three; installed `@llazyemail/template-runtime-display` 1.2.1
- Rendered outputs: default `hn` from `content/content2.js` 128 lines / 9,592 bytes; `hn-without-ads` 121 lines / 8,877 bytes; `content1.js` byte-identical to `content2.js`; `content3.js` differs only by the padded last grid row (5 images); `--content=archive/legacy/Work/src/content-from-markdown.html` 389 lines / 24,160 bytes; `--template=nope` exits 1 with `unknown --template "nope" (supported: hn, hn-without-ads)`; default output contains raw `Q&A` twice; Node prints `MODULE_TYPELESS_PACKAGE_JSON` when loading `content/content2.js`

## Files quoted or described

- README (purpose quote, "Current state" section, layout table, ecosystem list, legacy callouts, license badge and License section): https://github.com/LLazyEmail/hn_email_template/blob/main/README.md
- Agent guide (code map, commands, "tables + inline styles, no flex/grid", gotchas including "Only `--template=hn` is supported" and "No root `package.json`"): https://github.com/LLazyEmail/hn_email_template/blob/main/AGENTS.md
- Contributing guide (`cd Work && npm test`, changesets): https://github.com/LLazyEmail/hn_email_template/blob/main/CONTRIBUTING.md
- Architecture (current flow diagram, `document()` vs `xhtmlDocument()`): https://github.com/LLazyEmail/hn_email_template/blob/main/docs/architecture.md
- Four phases: https://github.com/LLazyEmail/hn_email_template/blob/main/docs/history/README.md
- ADR 0001, module boundaries: https://github.com/LLazyEmail/hn_email_template/blob/main/docs/adr/0001-module-boundaries.md
- CLI and `renderHn()`: https://github.com/LLazyEmail/hn_email_template/blob/main/scripts/generate-template.js
- Chrome (head, preheader, main, footer, attributes): https://github.com/LLazyEmail/hn_email_template/blob/main/scripts/hn-parts.js
- Ads and image grid: https://github.com/LLazyEmail/hn_email_template/blob/main/scripts/hn-blocks.js
- Tests: https://github.com/LLazyEmail/hn_email_template/blob/main/scripts/generate-template.test.js
- Scripts package (`@llazyemail/template-runtime-display` ^1.2.1): https://github.com/LLazyEmail/hn_email_template/blob/main/scripts/package.json and registry config https://github.com/LLazyEmail/hn_email_template/blob/main/scripts/.npmrc
- Datasets and shape: https://github.com/LLazyEmail/hn_email_template/blob/main/content/README.md, https://github.com/LLazyEmail/hn_email_template/blob/main/content/content2.js, https://github.com/LLazyEmail/hn_email_template/blob/main/content/content3.js (5-image note)
- Fixtures: https://github.com/LLazyEmail/hn_email_template/tree/main/Work/fixtures
- `Work/` stub: https://github.com/LLazyEmail/hn_email_template/blob/main/Work/README.md
- Legacy archive (recovery SHA `2964317676761f00b8ac74550c2ddc61523fcd98`, replacement table): https://github.com/LLazyEmail/hn_email_template/blob/main/archive/legacy/README.md
- Stale docs: https://github.com/LLazyEmail/hn_email_template/blob/main/tests/README.md, https://github.com/LLazyEmail/hn_email_template/blob/main/generated/README.md
- Sub-modules overview: https://github.com/LLazyEmail/hn_email_template/blob/main/sub-modules/README.md
- Sub-module manifests: https://github.com/LLazyEmail/hn_email_template/blob/main/sub-modules/Typography/package.json, https://github.com/LLazyEmail/hn_email_template/blob/main/sub-modules/innerComponents/package.json, https://github.com/LLazyEmail/hn_email_template/blob/main/sub-modules/Miscellaneous/package.json
- Unsubscribe component validation: https://github.com/LLazyEmail/hn_email_template/blob/main/sub-modules/Miscellaneous/src/components/unsubscribe.js
- Root Changesets config: https://github.com/LLazyEmail/hn_email_template/blob/main/package.json, https://github.com/LLazyEmail/hn_email_template/blob/main/pnpm-workspace.yaml, https://github.com/LLazyEmail/hn_email_template/blob/main/.changeset/config.json
- Workflows: https://github.com/LLazyEmail/hn_email_template/tree/main/.github/workflows (`node.js.yml`, `eslint.yml`, `codeql-analysis.yml`, `changesets.yml`, `npm-publish.yml`, `add-changeset.yml`, `add-bot-changeset.yml`)
- npm registry for `atherdon-newsletter-js-layouts-typography` (latest 4.0.2, repository `LLazyEmail/_trying_simple_tags`): https://www.npmjs.com/package/atherdon-newsletter-js-layouts-typography

## Pull requests

- #329 render via template-runtime-display: https://github.com/LLazyEmail/hn_email_template/pull/329
- #331 Node 22/24 and scripts job on Node 24: https://github.com/LLazyEmail/hn_email_template/pull/331
- #332 restore xmlns:v/xmlns:o and body attributes: https://github.com/LLazyEmail/hn_email_template/pull/332
- #333 ads and image grid, lint in tests: https://github.com/LLazyEmail/hn_email_template/pull/333
- #343 current-state README, old READMEs preserved: https://github.com/LLazyEmail/hn_email_template/pull/343
- #347, #354 merged removals; #348–#353 and #355–#358 closed unmerged: https://github.com/LLazyEmail/hn_email_template/pull/347, https://github.com/LLazyEmail/hn_email_template/pull/354, https://github.com/LLazyEmail/hn_email_template/pull/348
- #361 archive legacy Work/outerTemplate/local packages: https://github.com/LLazyEmail/hn_email_template/pull/361
- #362 `--template=hn-without-ads`: https://github.com/LLazyEmail/hn_email_template/pull/362
- #363 Changesets; #364–#368 publish fixes: https://github.com/LLazyEmail/hn_email_template/pull/363, https://github.com/LLazyEmail/hn_email_template/pull/368
- Open drafts: #369 LICENSE and README links https://github.com/LLazyEmail/hn_email_template/pull/369; #370 CONTRIBUTING/docs links https://github.com/LLazyEmail/hn_email_template/pull/370; #371 edge-case tests and fixes https://github.com/LLazyEmail/hn_email_template/pull/371; #372 examples https://github.com/LLazyEmail/hn_email_template/pull/372; #373 execution plan https://github.com/LLazyEmail/hn_email_template/pull/373; #374 auto-rebase workflow https://github.com/LLazyEmail/hn_email_template/pull/374

## Issues

- Open issues referenced by the plan (#217, #143, #127, #113, #81, #4): https://github.com/LLazyEmail/hn_email_template/issues?q=is%3Aissue
- #330 "HN script to standartise the typings of templates": https://github.com/LLazyEmail/hn_email_template/issues/330

## Runs

- Node.js CI on `main` after #368 (success, 2026-11-29): https://github.com/LLazyEmail/hn_email_template/actions/runs/46277701907
- Publish to npm after #368 (success, "No unpublished projects to publish."): https://github.com/LLazyEmail/hn_email_template/actions/runs/46277725213
- Earlier failed publish attempts on 2026-11-29: https://github.com/LLazyEmail/hn_email_template/actions/runs/46277257838
