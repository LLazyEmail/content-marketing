# Sources: awesome-email-marketing article

All facts in [`awesome-email-marketing.md`](./awesome-email-marketing.md) come from these files, PRs and runs. The article was first measured on 16 November 2026 (Kyiv time) at `main` = `5f1ad49`, and refreshed on 29 December 2026 (Kyiv time) at `main` = `5c882af` (committed 29 December 2026, 00:12 Kyiv time). The November figures are kept below for comparison.

## Repository and numbers

- Repo: https://github.com/LLazyEmail/awesome-email-marketing
- Live site: https://llazyemail.github.io/awesome-email-marketing/
- Created 2022-05-05 (`gh repo view`): 125 stars, 155 forks on 29 December 2026 (80 stars, 69 forks on 16 November 2026)
- Commits per year (`git log --format=%ad --date=format:%Y | sort | uniq -c`): 2022: 381, 2023: 2, 2026: 993 (2026: 420 on 16 November 2026); 1,376 commits in total
- README list entries (`rg -c '^\s*[-*] \[' README.md`): 683 (581 on 16 November 2026); `README.md` is 113,887 bytes
- Docs pages (`find website/docs -name '*.md*'`): 151 (136 on 16 November 2026)
- Outside contributors with PRs merged since 2026-09-01 (excluding atherdon, Dependabot and github-actions): 80 (31 on 16 November 2026)
- Unique URLs in link check: 1,567 of 2,537 links, with 25 errors and 2 timeouts (lychee report in issue #424, updated 28 December 2026); 1,160 unique URLs on 16 November 2026
- Live catalog API (`/api/v1/catalog.json`, generated 2026-12-28T22:12:32Z): version 1.1.0, 314 resources, 22 tags; `metrics.json` reports 151 docs pages
- Workflows in `.github/workflows/`: 17 (15 on 16 November 2026)
- Open pull requests on 29 December 2026: 22
- Origin note (Ukrainian): `awesome-email-marketing.md` in https://github.com/LLazyEmail/content-marketing

## Files described

- README: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/README.md
- AGENTS.md: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/AGENTS.md
- PR template: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/.github/PULL_REQUEST_TEMPLATE.md
- Docusaurus config (search, llms, copy-page plugins): https://github.com/LLazyEmail/awesome-email-marketing/blob/main/website/docusaurus.config.ts
- `website/package.json` (`prebuild`): https://github.com/LLazyEmail/awesome-email-marketing/blob/main/website/package.json
- Generators: https://github.com/LLazyEmail/awesome-email-marketing/tree/main/website/scripts
- Explore page: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/website/src/pages/explore.tsx
- Static API: https://github.com/LLazyEmail/awesome-email-marketing/tree/main/website/static/api/v1
- Pilot catalog: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/data/catalog.yml
- Generated pilot catalog JSON: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/data/catalog.json
- Pilot catalog generator: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/scripts/generate-from-catalog.py
- API docs page (v1.1 endpoints): https://github.com/LLazyEmail/awesome-email-marketing/blob/main/website/docs/api.mdx
- Live OpenAPI spec: https://llazyemail.github.io/awesome-email-marketing/api/v1/openapi.json
- Live tools endpoint: https://llazyemail.github.io/awesome-email-marketing/api/v1/tools.json
- Site 404 checker: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/website/scripts/check-site-404s.mjs
- Trailing-slash redirects: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/website/scripts/write-trailing-slash-redirects.mjs
- AI Agents for Email Marketing page: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/website/docs/tools/ai-agents-email.md
- Workflows: https://github.com/LLazyEmail/awesome-email-marketing/tree/main/.github/workflows
- Sync check logic (DA): https://github.com/LLazyEmail/documentation-actions/blob/main/.github/workflows/reusable-readme-sync.yml
- Auto-rebase caller (pr-rebase): https://github.com/LLazyEmail/awesome-email-marketing/blob/main/.github/workflows/auto-rebase-prs.yml
- Close superseded PRs caller (pr-rebase): https://github.com/LLazyEmail/awesome-email-marketing/blob/main/.github/workflows/close-superseded-prs.yml
- Docs sync feedback: https://github.com/LLazyEmail/awesome-email-marketing/blob/main/.github/workflows/docs-sync-feedback.yml
- Shared auto-rebase workflow: https://github.com/LLazyEmail/pr-rebase/blob/v1/.github/workflows/reusable-auto-rebase.yml

## Pull requests and issues

- #215–#219, #228: site launch, July 2026: https://github.com/LLazyEmail/awesome-email-marketing/pull/215
- #261–#269, #288: Industry Leaders section: https://github.com/LLazyEmail/awesome-email-marketing/pull/261
- #326, #327: Copy page / Open in AI: https://github.com/LLazyEmail/awesome-email-marketing/pull/326
- #340: PR template star request: https://github.com/LLazyEmail/awesome-email-marketing/pull/340
- #342, #389, #422: superseding PRs: https://github.com/LLazyEmail/awesome-email-marketing/pull/422
- #379: AGENTS.md: https://github.com/LLazyEmail/awesome-email-marketing/pull/379
- #410: roadmap / dual-source problem: https://github.com/LLazyEmail/awesome-email-marketing/issues/410
- #412: catalog pilot: https://github.com/LLazyEmail/awesome-email-marketing/pull/412
- #415: Start here page: https://github.com/LLazyEmail/awesome-email-marketing/pull/415
- #418: worked example (star comment, auto-rebase conflict report, merge resolution): https://github.com/LLazyEmail/awesome-email-marketing/pull/418
- #423: `pass-if-links-in-docs`: https://github.com/LLazyEmail/awesome-email-marketing/pull/423
- #424: weekly lychee report: https://github.com/LLazyEmail/awesome-email-marketing/issues/424
- #426: auto-changelog `output` fix (merged 16 November 2026): https://github.com/LLazyEmail/awesome-email-marketing/pull/426
- #427: lychee local links (merged 16 November 2026): https://github.com/LLazyEmail/awesome-email-marketing/pull/427
- #428: full section map (merged 16 November 2026): https://github.com/LLazyEmail/awesome-email-marketing/pull/428
- #429: Revue links archived (merged 16 November 2026): https://github.com/LLazyEmail/awesome-email-marketing/pull/429
- #273: empty ecommerce Industry Leader pages: https://github.com/LLazyEmail/awesome-email-marketing/issues/273
- Failing changelog run before #426: https://github.com/LLazyEmail/awesome-email-marketing/actions/runs/43941408076

## Changes since 16 November 2026

- #447: auto-rebase supersedes conflicting fork PRs; close superseded PRs on merge: https://github.com/LLazyEmail/awesome-email-marketing/pull/447
- #456: docs-sync feedback for contributor PRs, replacing `comment-readme-only.yml`: https://github.com/LLazyEmail/awesome-email-marketing/pull/456
- #454: Google Tag Manager: https://github.com/LLazyEmail/awesome-email-marketing/pull/454
- #473: auto-rebase labels conflicts, fails on skipped conflicts, reports failing checks: https://github.com/LLazyEmail/awesome-email-marketing/pull/473
- #476: live 404 checker and `check-site-404s.yml`: https://github.com/LLazyEmail/awesome-email-marketing/pull/476
- #477: trailing-slash 404 fix and `write-trailing-slash-redirects.mjs`: https://github.com/LLazyEmail/awesome-email-marketing/pull/477
- #494: catalog JSON export (`data/catalog.json`, `scripts/generate-from-catalog.py`): https://github.com/LLazyEmail/awesome-email-marketing/pull/494
- #549: documentation-actions callers bumped to `@v2.20.1`: https://github.com/LLazyEmail/awesome-email-marketing/pull/549
- #557: public API v1.1 (status, hasFreeTier, category, `tools.json`, `tags/*.json`, OpenAPI): https://github.com/LLazyEmail/awesome-email-marketing/pull/557
- #558: martech category pages: https://github.com/LLazyEmail/awesome-email-marketing/pull/558
- #559: AI Agents for Email Marketing page: https://github.com/LLazyEmail/awesome-email-marketing/pull/559
- #587: auto-rebase and close-superseded switched to `LLazyEmail/pr-rebase@v1` (27 December 2026): https://github.com/LLazyEmail/awesome-email-marketing/pull/587
- #568: Autentify Verify, merged directly on 28 December 2026: https://github.com/LLazyEmail/awesome-email-marketing/pull/568
- #595, #598: superseding PRs merged on 29 December 2026: https://github.com/LLazyEmail/awesome-email-marketing/pull/598

## Open pull requests on 29 December 2026

- #609: draft PR triage and next-cycle execution plan: https://github.com/LLazyEmail/awesome-email-marketing/pull/609
- #572: "Add Autentify Verify (supersedes #568)", green and `MERGEABLE/CLEAN`, but do not merge: #568 already added the entry. The contributor commented that it can be closed: https://github.com/LLazyEmail/awesome-email-marketing/pull/572
- #574: docs-only sync PR, green, but duplicates the Autentify Verify docs entry: https://github.com/LLazyEmail/awesome-email-marketing/pull/574
- #599, #600: superseding PRs that fail the README ↔ Docs sync check (README only); #600 is a draft and conflicts: https://github.com/LLazyEmail/awesome-email-marketing/pull/599
- #597: supersedes #575, conflicts, removes entries while fixing dead links: https://github.com/LLazyEmail/awesome-email-marketing/pull/597
- #593, #594, #596: superseding PRs for #579, #578 and #576: https://github.com/LLazyEmail/awesome-email-marketing/pull/593
- #569, #570, #575, #576, #578, #579: contributor PRs already superseded by the PRs above
- #601, #602, #603, #604, #606, #608, #610: contributor PRs; #608 is labeled `needs-docs-sync`
- #448, #474: reminders to add the `AUTO_REBASE_TOKEN` secret: https://github.com/LLazyEmail/awesome-email-marketing/issues/448
