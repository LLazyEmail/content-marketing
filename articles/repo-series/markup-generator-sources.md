# Sources: markup-generator article

All facts in [`markup-generator.md`](./markup-generator.md) come from these files, PRs, issues, runs and registry data. First measured on 16 November 2026 (Kyiv time) at `main` = `ee47ba9` (4.1.0). Refreshed on 29 December 2026 (Kyiv time) at `main` = [`2d18917`](https://github.com/LLazyEmail/markup-generator/commit/2d18917e525698a1b0e153f53965928cd09c339b) (4.3.1).

## Repository and registry

- Repo: https://github.com/LLazyEmail/markup-generator
- First commit: 2021-11-30 (`Create README.md`, then `Add files via upload`); 784 commits on `main` (`git rev-list --count HEAD`)
- Commits per month (`git log --format=%as | cut -c1-7 | sort | uniq -c`): none between 2023-06 and 2026-08; 197 in 2026-09, 109 in 2026-10, 106 in 2026-11, 22 in 2026-12
- npm versions and dates: `npm view markup-generator time` (0.1.1 2021-09-06, 1.0.0-1.3.0 2022-08-01..03, 2.1.0-2.7.0 2023-02-28..03-12, 3.0.0 2026-09-13, 4.0.0 2026-10-29, 4.1.0 2026-11-03, 4.2.0 2026-11-17, 4.3.0 2026-12-21, 4.3.1 2026-12-21): https://www.npmjs.com/package/markup-generator
- Downloads: 2,567 from 2026-11-28 to 2026-12-27 (earlier snapshot: 2,306 from 2026-10-17 to 2026-11-15): https://api.npmjs.org/downloads/point/last-month/markup-generator
- `npm view markup-generator@4.0.0 dependencies` and `npm view markup-generator@4.3.1 dependencies` return only `gray-matter`; `npm view @llazyemail/fs` returns 404

## Files quoted or described

- README (Why, API, "Arthur calling it WRITE", Node 20+, workflows, examples, release steps): https://github.com/LLazyEmail/markup-generator/blob/main/README.md
- Root package.json (version 4.3.1, description, gray-matter, pnpm 12.23.0, scripts): https://github.com/LLazyEmail/markup-generator/blob/main/package.json
- MIGRATION (v3 to v4, 4.0.0 to 4.1.0, deprecations): https://github.com/LLazyEmail/markup-generator/blob/main/MIGRATION.md
- CHANGELOG (4.0.0 bundling note, 4.1.0, 4.2.0, 4.3.0, 4.3.1, leftover Unreleased section): https://github.com/LLazyEmail/markup-generator/blob/main/CHANGELOG.md
- v4 monorepo phases (Phase 4 as published, superseded original plan): https://github.com/LLazyEmail/markup-generator/blob/main/docs/v4-monorepo.md
- Legacy notes (old/ and write/): https://github.com/LLazyEmail/markup-generator/blob/main/docs/legacy-notes.md
- Future ideas and status: https://github.com/LLazyEmail/markup-generator/blob/main/docs/future-ideas.md
- v5 deprecation plan: https://github.com/LLazyEmail/markup-generator/blob/main/docs/v5-deprecation-plan.md
- Architecture overview and dependency graph: https://github.com/LLazyEmail/markup-generator/blob/main/docs/architecture.md
- CLI, validation and error reference: https://github.com/LLazyEmail/markup-generator/blob/main/docs/cli-and-validation.md
- Public exports: https://github.com/LLazyEmail/markup-generator/blob/main/src/index.ts
- interpolate own-property lookup: https://github.com/LLazyEmail/markup-generator/blob/main/packages/template/src/templateGenerator.ts
- writeJson serializes before writing: https://github.com/LLazyEmail/markup-generator/blob/main/packages/read/src/json-io.ts
- Runnable examples and their tests: https://github.com/LLazyEmail/markup-generator/tree/main/examples, https://github.com/LLazyEmail/markup-generator/blob/main/examples/README.md, https://github.com/LLazyEmail/markup-generator/blob/main/tests/examples.test.ts
- Agent guide and contributor release flow: https://github.com/LLazyEmail/markup-generator/blob/main/AGENTS.md
- Test and coverage configuration: https://github.com/LLazyEmail/markup-generator/blob/main/vitest.config.ts
- Internal package docs: https://github.com/LLazyEmail/markup-generator/tree/main/docs/packages (read.md has the gray-matter decision)
- Error codes: https://github.com/LLazyEmail/markup-generator/blob/main/packages/fs/src/errors.ts
- writeGeneratedFile and overwrite policy: https://github.com/LLazyEmail/markup-generator/blob/main/packages/write/src/write.ts, https://github.com/LLazyEmail/markup-generator/blob/main/packages/write/src/types.ts
- writeGeneratedEmail (silent default, stable filename comment): https://github.com/LLazyEmail/markup-generator/blob/main/packages/email/src/writeGeneratedEmail.ts
- CLI package: https://github.com/LLazyEmail/markup-generator/tree/main/packages/cli
- CI matrix Node 22/24/26 and coverage: https://github.com/LLazyEmail/markup-generator/blob/main/.github/workflows/ci.yml
- Release loop (version PR, tag and GitHub Release, dispatch to npm publishing): https://github.com/LLazyEmail/markup-generator/blob/main/.github/workflows/changesets.yml, https://github.com/LLazyEmail/markup-generator/blob/main/scripts/release-tag.sh, https://github.com/LLazyEmail/markup-generator/blob/main/.github/workflows/npm-publish.yml
- Workflows: GitHub lists four active workflows on this repository; there is no auto-rebase workflow calling `LLazyEmail/pr-rebase`: https://github.com/LLazyEmail/markup-generator/actions, https://github.com/LLazyEmail/pr-rebase
- Render workflow with email-template-workflows (pinned to `8d28a67`, v3.1.1): https://github.com/LLazyEmail/markup-generator/blob/main/.github/workflows/render-with-action.yml

## Pull requests and issues

- #197, #200, #211, #223 TypeScript rebuild: https://github.com/LLazyEmail/markup-generator/pull/197, https://github.com/LLazyEmail/markup-generator/pull/200, https://github.com/LLazyEmail/markup-generator/pull/211, https://github.com/LLazyEmail/markup-generator/pull/223
- #234 crypto.randomUUID: https://github.com/LLazyEmail/markup-generator/pull/234
- #240 flatten to root, remove Nx: https://github.com/LLazyEmail/markup-generator/pull/240
- #242 writer contract, typed errors, CLI: https://github.com/LLazyEmail/markup-generator/pull/242
- #255 parallel tests deleting generated/: https://github.com/LLazyEmail/markup-generator/pull/255
- #257 writeGeneratedEmail: https://github.com/LLazyEmail/markup-generator/pull/257
- #264, #265 JSON helpers, resolveFromCwd, loadData: https://github.com/LLazyEmail/markup-generator/pull/264, https://github.com/LLazyEmail/markup-generator/pull/265
- #267 Jest to Vitest: https://github.com/LLazyEmail/markup-generator/pull/267
- Issue #272 Re-organization Version #4: https://github.com/LLazyEmail/markup-generator/issues/272
- #275, #276 pathExists/listTemplateFiles, DEFAULT_MESSAGES: https://github.com/LLazyEmail/markup-generator/pull/275, https://github.com/LLazyEmail/markup-generator/pull/276
- Issue #278 gray-matter: https://github.com/LLazyEmail/markup-generator/issues/278
- #279, #282, #285, #286, #287, #288 v4 phases 0-5: https://github.com/LLazyEmail/markup-generator/pull/279, https://github.com/LLazyEmail/markup-generator/pull/282, https://github.com/LLazyEmail/markup-generator/pull/285, https://github.com/LLazyEmail/markup-generator/pull/286, https://github.com/LLazyEmail/markup-generator/pull/287, https://github.com/LLazyEmail/markup-generator/pull/288
- #294 single argv parser: https://github.com/LLazyEmail/markup-generator/pull/294
- #301 Node 22/24/26 CI: https://github.com/LLazyEmail/markup-generator/pull/301
- #306 publish self-contained package: https://github.com/LLazyEmail/markup-generator/pull/306
- #313 keep gray-matter: https://github.com/LLazyEmail/markup-generator/pull/313
- #314 JSON_WRITE and --verbose: https://github.com/LLazyEmail/markup-generator/pull/314
- #317 formatMarkupError: https://github.com/LLazyEmail/markup-generator/pull/317
- #333 render workflow with email-template-workflows: https://github.com/LLazyEmail/markup-generator/pull/333
- #334 to #348 small docs improvements: https://github.com/LLazyEmail/markup-generator/pull/334 ... https://github.com/LLazyEmail/markup-generator/pull/348
- #349 Changesets: https://github.com/LLazyEmail/markup-generator/pull/349
- #350 Phase 4 documentation matches the published package: https://github.com/LLazyEmail/markup-generator/pull/350
- #351 README CI workflows section: https://github.com/LLazyEmail/markup-generator/pull/351
- #354 v5 deprecation plan: https://github.com/LLazyEmail/markup-generator/pull/354
- #355 Changesets release through npm trusted publishing: https://github.com/LLazyEmail/markup-generator/pull/355
- #356, #369, #370 Version packages (4.2.0, 4.3.0, 4.3.1): https://github.com/LLazyEmail/markup-generator/pull/356, https://github.com/LLazyEmail/markup-generator/pull/369, https://github.com/LLazyEmail/markup-generator/pull/370
- #360 pnpm 12.23.0: https://github.com/LLazyEmail/markup-generator/pull/360
- #363 Node 26 for release and render workflows: https://github.com/LLazyEmail/markup-generator/pull/363
- #365 fixed and tested usage examples, public validation exports: https://github.com/LLazyEmail/markup-generator/pull/365
- #366 interpolate edge-case tests and own-property lookup: https://github.com/LLazyEmail/markup-generator/pull/366
- #367 architecture overview, validation tests, writeJson fix: https://github.com/LLazyEmail/markup-generator/pull/367
- #368 CLI, validation and error reference: https://github.com/LLazyEmail/markup-generator/pull/368
- #371, #372 @types/node and GitHub Actions updates: https://github.com/LLazyEmail/markup-generator/pull/371, https://github.com/LLazyEmail/markup-generator/pull/372
- Open: #373 real-world fixtures, #374 next-cycle execution plan (draft): https://github.com/LLazyEmail/markup-generator/pull/373, https://github.com/LLazyEmail/markup-generator/pull/374
- Branches without pull requests: [feat/html-sanity-check](https://github.com/LLazyEmail/markup-generator/tree/feat/html-sanity-check), [feat/template-option-guards](https://github.com/LLazyEmail/markup-generator/tree/feat/template-option-guards), [feat/runtime-deprecation-warnings](https://github.com/LLazyEmail/markup-generator/tree/feat/runtime-deprecation-warnings)
- Issue #352 stale Phase 4 text, still open although fixed by #350: https://github.com/LLazyEmail/markup-generator/issues/352

## Local verification

- On 29 December 2026, Node 24.24.0 and pnpm 12.23.0: `pnpm install --frozen-lockfile`, `pnpm exec turbo run build test`, `pnpm run test:coverage`, `pnpm run typecheck` and `pnpm run lint` all passed.
- Turbo: 16 of 16 tasks successful. Root tests: 268 passed in 13 files. Package tests: fs 16, write 18, email 2, cli 18, read 14, template 29 (97 in total). Combined: 365 tests.
- Root coverage: 81.29% statements, 81.4% branches, 80.95% functions, 80.84% lines.
- Built root entry exports `validateTemplateData` and `hasErrors`; `writeJson(..., undefined)` throws `JSON_WRITE`.

- On `feat/runtime-deprecation-warnings` (`ac2f31c`), `tests/index.test.ts` fails `deprecated aliases are still exported` because `isFolderExists` is no longer the same function as `ensureDir`.

## Runs

- Green CI on main (`2d18917`): https://github.com/LLazyEmail/markup-generator/actions/runs/52375387972
- Render with email-template-workflows on main (`2d18917`): https://github.com/LLazyEmail/markup-generator/actions/runs/52375387956
- Version packages on main (`2d18917`): https://github.com/LLazyEmail/markup-generator/actions/runs/52375387847
- Publish to npm (4.3.1): https://github.com/LLazyEmail/markup-generator/actions/runs/50750083031
- Earlier snapshot (16 November 2026), green CI on main: https://github.com/LLazyEmail/markup-generator/actions/runs/43233138036
- Earlier snapshot (16 November 2026), Render with email-template-workflows on main: https://github.com/LLazyEmail/markup-generator/actions/runs/43233137960
