# Sources: markdown-regex article

All facts in [`markdown-regex.md`](./markdown-regex.md) come from these files, PRs, runs and registry endpoints. Measured on 29 December 2026 (Kyiv time) at `main` = [`bd20290`](https://github.com/LLazyEmail/markdown-regex/commit/bd20290cc8cc31ee593153c72bde122b3cd20155). The first version was measured on 16 November 2026 at `main` = `0e7f42f`; 151 commits landed between the two.

## Repository

- Repo: https://github.com/LLazyEmail/markdown-regex
- First commits: 2021-09-13 (`18eda94 Create readme.md`, `a7017db initial commit`). History: `git log --reverse`
- Commit counts: 1,040 on `main` (`git rev-list --count`); non-merge commits per year from `git log --no-merges --format=%ad --date=format:%Y` (2021: 53, 2022: 303, 2023: 8, 2025: 1, 2026: 309, of which 20 in March and 289 from September onward)
- Tags and dates: `1.2.6` 2022-11-22, `2.0.0` 2026-09-11, `2.1.0` / `2.1.1` 2026-09-29; `markdown-regex@2.2.0` and `markdown-regex@2.2.1` 2026-11-17, `markdown-regex@2.2.13` 2026-12-27, `markdown-regex@2.2.14` 2026-12-28 (`git log -1 --format=%ad <tag>`); changelog: https://github.com/LLazyEmail/markdown-regex/blob/main/CHANGELOG.md; releases: https://github.com/LLazyEmail/markdown-regex/releases
- Stars / forks: 10 / 4 (`gh repo view`)

## npm

- Package: https://www.npmjs.com/package/markdown-regex (`npm view markdown-regex version` → 2.2.14, same as `package.json` on `main`; the registry records publishing times: 2.2.0 and 2.2.1 on 2026-11-17, 2.2.14 on 2026-12-28, with provenance attestations)
- Downloads: https://api.npmjs.org/downloads/point/last-year/markdown-regex (4,697 for 2025-12-28 → 2026-12-27; the 16 November measurement was 1,034 for 2025-11-16 → 2026-11-15, which is what the 2023–2025 history paragraph refers to)

## Files quoted or described

- Patterns: https://github.com/LLazyEmail/markdown-regex/tree/main/packages/core/src/patterns; reference: https://github.com/LLazyEmail/markdown-regex/blob/main/docs/patterns-reference.md
- `extract()`: https://github.com/LLazyEmail/markdown-regex/blob/main/packages/core/src/extract.ts
- Factories: https://github.com/LLazyEmail/markdown-regex/blob/main/packages/core/src/factories.ts
- `isParsable`: https://github.com/LLazyEmail/markdown-regex/blob/main/packages/core/src/validate.ts
- Frontmatter: https://github.com/LLazyEmail/markdown-regex/blob/main/packages/frontmatter/src/index.ts
- Blocks: https://github.com/LLazyEmail/markdown-regex/blob/main/packages/blocks/src/index.ts and https://github.com/LLazyEmail/markdown-regex/blob/main/docs/blocks.md
- CLI: https://github.com/LLazyEmail/markdown-regex/blob/main/src/cli.ts
- Build: https://github.com/LLazyEmail/markdown-regex/blob/main/tsup.config.ts, https://github.com/LLazyEmail/markdown-regex/blob/main/turbo.json, https://github.com/LLazyEmail/markdown-regex/blob/main/package.json, https://github.com/LLazyEmail/markdown-regex/blob/main/pnpm-workspace.yaml, https://github.com/LLazyEmail/markdown-regex/blob/main/docs/subpaths-and-packaging.md
- ReDoS test: https://github.com/LLazyEmail/markdown-regex/blob/main/tests/redos.test.ts
- Source-of-truth test: https://github.com/LLazyEmail/markdown-regex/blob/main/tests/patterns-source-of-truth.test.ts
- Security policy: https://github.com/LLazyEmail/markdown-regex/blob/main/SECURITY.md
- Agent docs: https://github.com/LLazyEmail/markdown-regex/blob/main/AGENTS.md, https://github.com/LLazyEmail/markdown-regex/blob/main/SKILL.md, https://github.com/LLazyEmail/markdown-regex/blob/main/llms.txt, https://github.com/LLazyEmail/markdown-regex/blob/main/llms-full.txt
- MCP example: https://github.com/LLazyEmail/markdown-regex/blob/main/examples/mcp-tool-shape.ts
- Recipes: https://github.com/LLazyEmail/markdown-regex/tree/main/examples/recipes
- Documentation and packaging tests: https://github.com/LLazyEmail/markdown-regex/blob/main/tests/agent-docs.test.ts, https://github.com/LLazyEmail/markdown-regex/blob/main/tests/exports-and-helpers.test.ts, https://github.com/LLazyEmail/markdown-regex/blob/main/tests/subpaths-and-packaging.test.ts, https://github.com/LLazyEmail/markdown-regex/blob/main/tests/legacy-samples.test.ts
- Roadmap: https://github.com/LLazyEmail/markdown-regex/blob/main/PLAN.md
- Real-world fixtures: https://github.com/LLazyEmail/markdown-regex/tree/main/fixtures/real-world and https://github.com/LLazyEmail/markdown-regex/blob/main/.github/workflows/fixtures.yml
- CI: https://github.com/LLazyEmail/markdown-regex/blob/main/.github/workflows/ci.yml
- Release workflows: https://github.com/LLazyEmail/markdown-regex/blob/main/.github/workflows/changesets.yml, https://github.com/LLazyEmail/markdown-regex/blob/main/.github/workflows/npm-publish.yml, https://github.com/LLazyEmail/markdown-regex/blob/main/.github/workflows/add-bot-changeset.yml, https://github.com/LLazyEmail/markdown-regex/blob/main/.changeset/config.json
- Auto-rebase: https://github.com/LLazyEmail/markdown-regex/blob/main/.github/workflows/auto-rebase-prs.yml → https://github.com/LLazyEmail/pr-rebase/blob/v1/.github/workflows/reusable-auto-rebase.yml
- Code scanning workflows: https://github.com/LLazyEmail/markdown-regex/blob/main/.github/workflows/codeql-analysis.yml, https://github.com/LLazyEmail/markdown-regex/blob/main/.github/workflows/semgrep.yml

## Local measurements (Node 24.24.0, pnpm 12.31.0)

- `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm typecheck` and `pnpm lint`: passed
- `pnpm test`: 340 tests passed in 24 files; `pnpm test:fixtures`: 16 tests passed across five fixture folders
- `dist/index.global.js`: 7,685 bytes (tsup reports 7.50 KB), 2,218 bytes gzipped; 22 exported `REGEXP_*` constants, all with the `g` flag
- `src/cli.ts`: 87 lines
- The usage examples, the frontmatter and custom-blocks examples, and the current extraction output was checked against the built package; `examples/recipes/*.mjs` and `examples/*.js` ran successfully

## Pull requests and runs

- #416 Renovate: `changesets/action` → v2.1.2 (the breaking bump)
- #419 Version packages (2.2.0), merged 2026-11-04
- Failed "Version packages" runs: https://github.com/LLazyEmail/markdown-regex/actions/runs/41772604942 and https://github.com/LLazyEmail/markdown-regex/actions/runs/42188475902
- #429 ci(release): fix changesets/action v2 inputs so 2.2.0 actually ships (merged 2026-11-17): https://github.com/LLazyEmail/markdown-regex/pull/429
- #430 docs(agents): subpaths + CLI in agent docs, `tests/agent-docs.test.ts` (merged 2026-11-17, released in 2.2.1): https://github.com/LLazyEmail/markdown-regex/pull/430
- #431 fix(extract): placeholder and italic false positives (merged 2026-11-17, released in 2.2.1): https://github.com/LLazyEmail/markdown-regex/pull/431
- #407 tracking issue: nested custom blocks + email remark rendering (open)
- #490 chore: switch auto-rebase to LLazyEmail/pr-rebase (merged): https://github.com/LLazyEmail/markdown-regex/pull/490
- Latest successful npm publish run, `markdown-regex@2.2.14`: https://github.com/LLazyEmail/markdown-regex/actions/runs/52353085946

## Open pull requests on 29 December 2026

- #495 fix(deps): update Vite to 8.4.6 for critical security alert (draft; supersedes #478): https://github.com/LLazyEmail/markdown-regex/pull/495
- #494 docs: add next-cycle execution plan (draft): https://github.com/LLazyEmail/markdown-regex/pull/494
- #492 Version packages, 2.2.15: https://github.com/LLazyEmail/markdown-regex/pull/492
- #487 Renovate: globals → 17.15.1: https://github.com/LLazyEmail/markdown-regex/pull/487
- #482 Renovate: typescript-eslint → 8.77.0: https://github.com/LLazyEmail/markdown-regex/pull/482
- #478 Dependabot: Vite 8.3.5 → 8.4.4 (conflicting with `main`): https://github.com/LLazyEmail/markdown-regex/pull/478
- #473 Renovate: eslint → 10.17.0: https://github.com/LLazyEmail/markdown-regex/pull/473
- #468 Renovate: glob → 15.0.17: https://github.com/LLazyEmail/markdown-regex/pull/468
- #463 Dependabot: minimatch 11.0.8 → 11.0.10: https://github.com/LLazyEmail/markdown-regex/pull/463

## Security on 29 December 2026

- Dependabot: https://github.com/LLazyEmail/markdown-regex/security/dependabot — two open alerts, both development dependencies (204 fixed)
  - [#277](https://github.com/LLazyEmail/markdown-regex/security/dependabot/277), critical: Vite 8.3.5, GHSA-p4f5-76q4-ffq7; fixed in 8.3.7
  - [#275](https://github.com/LLazyEmail/markdown-regex/security/dependabot/275), low: minimatch 11.0.8, GHSA-3924-r96c-gp9w; fixed in 11.0.10
  - [#271](https://github.com/LLazyEmail/markdown-regex/security/dependabot/271), minimatch: fixed through the override in `pnpm-workspace.yaml`
- Code scanning: https://github.com/LLazyEmail/markdown-regex/security/code-scanning — seven open high-severity CodeQL alerts, #17–#20 and #22–#24 (`js/polynomial-redos`, and `js/redos` for #23)

## Upstream references

- Changesets: https://github.com/changesets/changesets
- `changesets/action` v2.1.2 source (`CHANGESETS_OUTPUT` events): https://github.com/changesets/action/blob/v2.1.2/src/run.ts
- GitHub: events triggered by `GITHUB_TOKEN` do not start new runs, except `workflow_dispatch` / `repository_dispatch`: https://docs.github.com/en/actions/using-workflows/triggering-a-workflow#triggering-a-workflow-from-a-workflow
- npm trusted publishing: https://docs.npmjs.com/trusted-publishers
- Earlier article (2.x migration): [`../../markdown-regex-article.md`](../../markdown-regex-article.md)
