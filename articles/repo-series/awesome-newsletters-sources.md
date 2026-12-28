# Sources: awesome-newsletters article

All facts in [`awesome-newsletters.md`](./awesome-newsletters.md) come from these files, PRs and runs. Measured on 29 December 2026 (Kyiv time) at [`main` = `0cc002d`](https://github.com/LLazyEmail/awesome-newsletters/tree/0cc002d5041550af2416de98bbe283ed97128747). The previous measurement was on 16 November 2026 at `85a71cb`; [changes between the two](https://github.com/LLazyEmail/awesome-newsletters/compare/85a71cb...0cc002d) span 45 commits.

## Repository

- Repo: https://github.com/LLazyEmail/awesome-newsletters
- Site: https://llazyemail.github.io/awesome-newsletters/
- First commit: 2021-08-11 (`Initial commit`); 344 commits on `main`, 302 in the last 90 days (`git rev-list --count`)
- Commits per month (`git log --format=%as | cut -c1-7 | sort | uniq -c`): 14 in 2021-08, 9 in 2022-07, 250 in 2026-10, 40 in 2026-11, 12 in 2026-12
- 148 pull requests at the time of writing: 116 merged, 27 closed without merge, 5 open; 120 were opened on 2026-10-29 (UTC). The 16 November 2026 snapshot had 132 pull requests, 26 closed without merge (`gh pr list --state all`)
- README: 24 `##` sections and 131 link bullets (`grep`)
- [awesome-email-marketing](https://github.com/LLazyEmail/awesome-email-marketing): 125 stars (`gh repo view`)
- Script and workflow sizes: six website generators, 437 lines; four root README checks, 302 lines; 14 workflows of 13 to 64 lines each (`wc -l`)

## Files quoted or described

- README: https://github.com/LLazyEmail/awesome-newsletters/blob/main/README.md
- Agent rules ("Keep all existing list entries"): https://github.com/LLazyEmail/awesome-newsletters/blob/main/AGENTS.md
- Merge checklist: https://github.com/LLazyEmail/awesome-newsletters/blob/main/MERGE_ORDER.md
- Scratch notes: https://github.com/LLazyEmail/awesome-newsletters/tree/main/notes
- README to docs mapping: https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/scripts/generate-docs-from-readme.mjs
- Catalog generator (ITEM_RE, TAG_RULES): https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/scripts/generate-catalog.mjs
- Notable-newsletters generator (SKIP set): https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/scripts/generate-notable-newsletters.mjs
- Metrics generator: https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/scripts/generate-metrics.mjs
- Docs index and changelog generators: https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/scripts/generate-docs-index.mjs, https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/scripts/generate-changelog.mjs
- npm scripts (prebuild, prestart): https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/package.json
- Explore page: https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/src/pages/explore.tsx
- ResourceFilter (AND tag filter, 100 results per step, show all): https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/src/components/ResourceFilter/index.tsx
- Catalog API (226 items, 12 tags, generated 2026-11-28): https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/static/api/v1/catalog.json
- Notable-newsletters API (count 14, excludes `overview`): https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/static/api/v1/notable-newsletters.json
- Metrics API (141 README links, 47 docs files, generated 2026-11-28): https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/static/api/v1/metrics.json
- TLDR profile front matter: https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/docs/notable-newsletters/tldr.md
- Structured entries seed: https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/src/data/entries/directories.yaml and https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/src/data/entries/README.md
- Local README checks: https://github.com/LLazyEmail/awesome-newsletters/blob/main/scripts/validate-entry-format.mjs, https://github.com/LLazyEmail/awesome-newsletters/blob/main/scripts/check-duplicate-links.mjs, https://github.com/LLazyEmail/awesome-newsletters/blob/main/scripts/check-sorted-sections.mjs
- Workflows: https://github.com/LLazyEmail/awesome-newsletters/tree/main/.github/workflows (deploy.yml permissions, docs-ci.yml Monday cron, validate-entries.yml `entry-format-mode: fail`, check-*.yml warn modes)
- DA push retry used by the catalog workflow: https://github.com/LLazyEmail/documentation-actions/blob/main/.github/workflows/reusable-catalog-api.yml
- Contributor and CI guide: https://github.com/LLazyEmail/awesome-newsletters/blob/main/docs/CI.md
- Contributing guide: https://github.com/LLazyEmail/awesome-newsletters/blob/main/CONTRIBUTING.md
- Website build and API documentation: https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/README.md
- Docusaurus configuration (`onBrokenLinks: 'throw'`): https://github.com/LLazyEmail/awesome-newsletters/blob/main/website/docusaurus.config.ts
- Table-of-contents check: https://github.com/LLazyEmail/awesome-newsletters/blob/main/scripts/check-readme-toc.mjs, https://github.com/LLazyEmail/awesome-newsletters/blob/main/tests/readme-toc/README.md
- Unit tests (28 script tests and 15 TOC tests pass): https://github.com/LLazyEmail/awesome-newsletters/tree/main/website/test/scripts, https://github.com/LLazyEmail/awesome-newsletters/tree/main/tests/readme-toc
- Auto-rebase caller: https://github.com/LLazyEmail/awesome-newsletters/blob/main/.github/workflows/auto-rebase-prs.yml, calling https://github.com/LLazyEmail/pr-rebase/blob/v1/.github/workflows/reusable-auto-rebase.yml

## Commits cited

- `82839d7` Merge pull request #132, followed by `915d78d` chore(api): regenerate newsletter catalog JSON and `85a71cb` chore(changelog): regenerate after merged pull request

- `4f6b2a4` chore(api): regenerate newsletter catalog JSON (catalog and metrics): https://github.com/LLazyEmail/awesome-newsletters/commit/4f6b2a4
- `0cc002d` chore(changelog): regenerate after merged pull request (current `main`): https://github.com/LLazyEmail/awesome-newsletters/commit/0cc002d

## Pull requests

- #2 Update content.md (2022, outside contributor): https://github.com/LLazyEmail/awesome-newsletters/pull/2
- #4 to #14 hygiene, e.g. #6 move scratch files into notes/: https://github.com/LLazyEmail/awesome-newsletters/pull/6
- #32, #33, #34 README checks: https://github.com/LLazyEmail/awesome-newsletters/pull/32, https://github.com/LLazyEmail/awesome-newsletters/pull/33, https://github.com/LLazyEmail/awesome-newsletters/pull/34
- #35 soften lychee to summary-only: https://github.com/LLazyEmail/awesome-newsletters/pull/35
- #37 local search: https://github.com/LLazyEmail/awesome-newsletters/pull/37
- #69 to #80 notable-newsletter profiles: https://github.com/LLazyEmail/awesome-newsletters/pull/69 ... https://github.com/LLazyEmail/awesome-newsletters/pull/80
- #98 directories.yaml seed: https://github.com/LLazyEmail/awesome-newsletters/pull/98
- #105 notable-newsletter issue form: https://github.com/LLazyEmail/awesome-newsletters/pull/105
- #118 to #120 adopt DA README checks: https://github.com/LLazyEmail/awesome-newsletters/pull/118, https://github.com/LLazyEmail/awesome-newsletters/pull/119, https://github.com/LLazyEmail/awesome-newsletters/pull/120
- #121 combine README section PRs: https://github.com/LLazyEmail/awesome-newsletters/pull/121
- #122 combine website PRs: https://github.com/LLazyEmail/awesome-newsletters/pull/122
- #123 MERGE_ORDER.md: https://github.com/LLazyEmail/awesome-newsletters/pull/123
- #124 changelog unsafe-config fix: https://github.com/LLazyEmail/awesome-newsletters/pull/124
- #125 rebase-retry for regen workflows: https://github.com/LLazyEmail/awesome-newsletters/pull/125
- #126 pin DA to @v1 (v1.1.1): https://github.com/LLazyEmail/awesome-newsletters/pull/126
- #127 Pages deploy startup_failure: https://github.com/LLazyEmail/awesome-newsletters/pull/127
- #130 consolidate into docs-ci: https://github.com/LLazyEmail/awesome-newsletters/pull/130
- #131 shared built-image check (zero references caveat): https://github.com/LLazyEmail/awesome-newsletters/pull/131
- #132 Add They Sent It (outside contributor): https://github.com/LLazyEmail/awesome-newsletters/pull/132
- #133 bump DA to v2 (merged 2026-11-17): https://github.com/LLazyEmail/awesome-newsletters/pull/133
- #134 README automation and reports: https://github.com/LLazyEmail/awesome-newsletters/pull/134
- #138 drop overview from notable JSON, paginate Explore, refresh metrics: https://github.com/LLazyEmail/awesome-newsletters/pull/138
- #139 mirror the remaining README sections: https://github.com/LLazyEmail/awesome-newsletters/pull/139
- #140 short Pages deploy alias: https://github.com/LLazyEmail/awesome-newsletters/pull/140
- #141 DA short-name aliases: https://github.com/LLazyEmail/awesome-newsletters/pull/141
- #142 short DA aliases for auto-rebase and awesome-checks: https://github.com/LLazyEmail/awesome-newsletters/pull/142
- #144 auto-rebase conflict and failing-check reporting: https://github.com/LLazyEmail/awesome-newsletters/pull/144
- #145 Add MAILALO Clean guide (open, fork): https://github.com/LLazyEmail/awesome-newsletters/pull/145
- #146 Add Awesome Lead Magnet Ebooks (open, fork): https://github.com/LLazyEmail/awesome-newsletters/pull/146
- #147 contributor and CI guide: https://github.com/LLazyEmail/awesome-newsletters/pull/147
- #148 unit tests for README checks and website generators: https://github.com/LLazyEmail/awesome-newsletters/pull/148
- #149 report-only README table-of-contents check: https://github.com/LLazyEmail/awesome-newsletters/pull/149
- #151 Add Mailcheck and DMARC-Check (open, fork): https://github.com/LLazyEmail/awesome-newsletters/pull/151
- #152 Add affiliate commission calculator widget (open, fork): https://github.com/LLazyEmail/awesome-newsletters/pull/152
- #153 migrate auto-rebase to LLazyEmail/pr-rebase (merged 2026-12-27): https://github.com/LLazyEmail/awesome-newsletters/pull/153
- #154 next-cycle execution plan (open draft): https://github.com/LLazyEmail/awesome-newsletters/pull/154

## Proposed plan and issues

- Next-cycle execution plan in #154: https://github.com/LLazyEmail/awesome-newsletters/blob/docs/next-cycle-execution-plan/docs/plans/next-cycle-execution-plan.md
- #135 skip overview.md (fixed on `main`, still open): https://github.com/LLazyEmail/awesome-newsletters/issues/135
- #136 Explore results cap (fixed on `main`, still open): https://github.com/LLazyEmail/awesome-newsletters/issues/136
- #137 stale metrics.json (fixed on `main`, still open): https://github.com/LLazyEmail/awesome-newsletters/issues/137
- #143 add `AUTO_REBASE_TOKEN` secret (open): https://github.com/LLazyEmail/awesome-newsletters/issues/143
- #150 B2B newsletter sponsorship pricing research (open): https://github.com/LLazyEmail/awesome-newsletters/issues/150

## Runs

- Deploy startup_failure cited in #127: https://github.com/LLazyEmail/awesome-newsletters/actions/runs/41042467037
- Green PR checks on #133 in November 2026 (Docs CI, Build images, README checks): https://github.com/LLazyEmail/awesome-newsletters/actions/runs/43943533305
- Green script unit tests on `main` on 2026-12-27: https://github.com/LLazyEmail/awesome-newsletters/actions/runs/52102314958
- Green README TOC check on `main` on 2026-12-27: https://github.com/LLazyEmail/awesome-newsletters/actions/runs/52102314934
- Latest failed scheduled auto-rebase on 2026-12-28: https://github.com/LLazyEmail/awesome-newsletters/actions/runs/52323925364
- Docs CI on #145 (failed build-results comment step): https://github.com/LLazyEmail/awesome-newsletters/actions/runs/46109991433
