# Sources: template-runtime-display article

All facts in [`template-runtime-display.md`](./template-runtime-display.md) come from these files, PRs and runs. First measured on 16 November 2026 (Kyiv time) at `main` = `3c1336e` (1.2.1). Refreshed on 29 December 2026 (Kyiv time) at `main` = `9eac486` (1.3.0).

## Repository

- Repo: https://github.com/LLazyEmail/template-runtime-display
- First commit: 2026-09-30 (`e5c0e87 Initial commit`, then `67763f9 moving files here`); 247 commits on `main` (`git rev-list --count HEAD`)
- Package: `@llazyemail/template-runtime-display` 1.3.0, Node >=24, one runtime dependency `@llazyemail/render-template` `^0.3.0`, GitHub Packages: https://github.com/LLazyEmail/template-runtime-display/blob/main/package.json
- Releases (0.5.0 2026-09-30 to v1.3.0 2026-12-29 00:14 Kyiv time): https://github.com/LLazyEmail/template-runtime-display/releases
- Changelog (1.2.2 to 1.3.0): https://github.com/LLazyEmail/template-runtime-display/blob/main/CHANGELOG.md
- Published to GitHub Packages: 1.3.0, 1.2.5, 1.2.4, 1.2.1 and earlier; 1.2.2 and 1.2.3 are not listed (checked with the packages API on 29 December 2026)
- Size: 3,107 lines in `src/` (`wc -l $(git ls-files 'src/*.ts')`); largest files `src/inspect/inspect.ts` 307, `src/quality/text.ts` 262, `src/quality/lint.ts` 221

## Behaviour check

- Hook output reproduced locally on 29 December 2026: `npm ci && npm run build && node dist/cli.js inspect examples/inspect-demo.mjs --out /tmp/r.html` printed the trace shown (6 parts, 1132 chars; `main` 412 chars) and exited 1. `main` grew from 273 chars because 1.2.5 wraps the CTA in a table.
- `node dist/cli.js inspect examples/inspect-demo.mjs --out /tmp/r.html --fail-on warn` exited 1.
- `npm run test:coverage`: 21 test files, 460 tests passed; 36 files fully covered; statements 961/961, branches 731/731, functions 198/198, lines 857/857.
- `npm run corpus`: weekly ok (5 parts), receipt ok (4), postmark ok (1), lit ok (1), broken not ok (6); wrote 5 letters to `corpus/out`.
- `renderEmail(..., { check: true })` on a bare shell returned findings `warn unsubscribe-present` and `warn preheader-length`.
- Runnable examples `examples/basic-render.mjs`, `diff-explain.mjs`, `export-html.mjs` and `quality-report.mjs` ran from the build.

## Files quoted or described

- README (pitch, fragments table, error modes, Lit caveat, install with `NODE_AUTH_TOKEN`, dependencies, auto-rebase, stale "Planned" section): https://github.com/LLazyEmail/template-runtime-display/blob/main/README.md
- Agent guide (six hard rules, release loop, layout): https://github.com/LLazyEmail/template-runtime-display/blob/main/AGENTS.md
- Inspector guide: https://github.com/LLazyEmail/template-runtime-display/blob/main/docs/inspector.md
- Quality toolkit design doc (Why, Status, Constraints, Open questions; stale "draft, not merged" line): https://github.com/LLazyEmail/template-runtime-display/blob/main/docs/email-quality-toolkit.md
- Quality edge cases (attribute and color matching fixes in 1.2.2): https://github.com/LLazyEmail/template-runtime-display/blob/main/docs/quality-edge-cases.md
- CLI and pipeline reference: https://github.com/LLazyEmail/template-runtime-display/blob/main/docs/cli-and-pipeline.md
- Preview and color schemes: https://github.com/LLazyEmail/template-runtime-display/blob/main/docs/preview-and-themes.md
- Demo with a broken part: https://github.com/LLazyEmail/template-runtime-display/blob/main/examples/inspect-demo.mjs
- Runnable examples: https://github.com/LLazyEmail/template-runtime-display/blob/main/examples/README.md
- Release corpus: https://github.com/LLazyEmail/template-runtime-display/blob/main/corpus/README.md, https://github.com/LLazyEmail/template-runtime-display/blob/main/corpus/letters.ts, https://github.com/LLazyEmail/template-runtime-display/blob/main/scripts/corpus.mjs
- Build config (IIFE global, subpaths, external render-template comment): https://github.com/LLazyEmail/template-runtime-display/blob/main/tsup.config.ts
- explain(): https://github.com/LLazyEmail/template-runtime-display/blob/main/src/runtime/explain.ts
- DisplayError: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/runtime/errors.ts
- Email preset and `check` option: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/templates/email/email.ts
- CTA wrapped in a table: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/templates/main/main.ts
- Inspector page and sandboxed iframes: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/inspect/inspect.ts
- Light / Dark scheme pinning: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/inspect/scheme.ts
- Render diff: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/inspect/diff.ts
- Dev server, loopback and Host check: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/cli/server.ts
- Child process with 10 s timeout: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/cli/fork.ts
- Size check (CLIP_BYTES, NEAR_BYTES): https://github.com/LLazyEmail/template-runtime-display/blob/main/src/quality/size.ts
- Plain text: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/quality/text.ts
- Lint rules and `{ off }`: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/quality/lint.ts; contrast: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/quality/contrast.ts
- Remaining lint rules and `stripTags`: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/quality/extraRules.ts
- qualityReport: https://github.com/LLazyEmail/template-runtime-display/blob/main/src/quality/report.ts
- Coverage thresholds (100): https://github.com/LLazyEmail/template-runtime-display/blob/main/vitest.config.ts
- CI matrix Node 24/26: https://github.com/LLazyEmail/template-runtime-display/blob/main/.github/workflows/ci.yml
- Generate workflow (email-template-workflows v3.1.1): https://github.com/LLazyEmail/template-runtime-display/blob/main/.github/workflows/generate.yml
- Release corpus workflow: https://github.com/LLazyEmail/template-runtime-display/blob/main/.github/workflows/corpus.yml
- Changesets release loop: https://github.com/LLazyEmail/template-runtime-display/blob/main/.github/workflows/changesets.yml, https://github.com/LLazyEmail/template-runtime-display/blob/main/.github/workflows/publish.yml, https://github.com/LLazyEmail/template-runtime-display/blob/main/.github/workflows/add-bot-changeset.yml
- Auto-rebase (LLazyEmail/pr-rebase v1.0.0, SHA `d21107a`): https://github.com/LLazyEmail/template-runtime-display/blob/main/.github/workflows/auto-rebase-prs.yml
- Sample generator using markup-generator: https://github.com/LLazyEmail/template-runtime-display/blob/main/scripts/generate.mjs
- Worker and CLI test fixtures, including `syntax.mjs`: https://github.com/LLazyEmail/template-runtime-display/tree/main/test/fixtures

## Pull requests

- #17 move deepseek helpers into src: https://github.com/LLazyEmail/template-runtime-display/pull/17
- #19 split the renderer and install render-template: https://github.com/LLazyEmail/template-runtime-display/pull/19
- #20, #22, #28, #29 adopt render-template: https://github.com/LLazyEmail/template-runtime-display/pull/20, https://github.com/LLazyEmail/template-runtime-display/pull/22, https://github.com/LLazyEmail/template-runtime-display/pull/28, https://github.com/LLazyEmail/template-runtime-display/pull/29
- #26 DisplayError and message catalog: https://github.com/LLazyEmail/template-runtime-display/pull/26
- #32, #33 Lit adapter and string contract docs: https://github.com/LLazyEmail/template-runtime-display/pull/32, https://github.com/LLazyEmail/template-runtime-display/pull/33
- #40, #41, #42 configurable document shell: https://github.com/LLazyEmail/template-runtime-display/pull/40, https://github.com/LLazyEmail/template-runtime-display/pull/41, https://github.com/LLazyEmail/template-runtime-display/pull/42
- #44 restore 100% coverage: https://github.com/LLazyEmail/template-runtime-display/pull/44
- #48 live inspector and CLI: https://github.com/LLazyEmail/template-runtime-display/pull/48
- #49 size, plain text, JSON trace: https://github.com/LLazyEmail/template-runtime-display/pull/49
- #52 lintEmail: https://github.com/LLazyEmail/template-runtime-display/pull/52
- #55 dark-mode contrast: https://github.com/LLazyEmail/template-runtime-display/pull/55
- #57 Node 24/26 CI matrix: https://github.com/LLazyEmail/template-runtime-display/pull/57
- #73 qualityReport and check: true: https://github.com/LLazyEmail/template-runtime-display/pull/73
- #75 inspector findings and --fail-on (260 tests): https://github.com/LLazyEmail/template-runtime-display/pull/75
- #78 correct runtime dependencies: https://github.com/LLazyEmail/template-runtime-display/pull/78
- #82 render-template from GitHub Packages instead of a git pin: https://github.com/LLazyEmail/template-runtime-display/pull/82
- #84 changesets release flow: https://github.com/LLazyEmail/template-runtime-display/pull/84
- #90 explain, inspect and diffRenders examples and tests: https://github.com/LLazyEmail/template-runtime-display/pull/90
- #91 quality and CLI edge cases, attribute and color matching fixes: https://github.com/LLazyEmail/template-runtime-display/pull/91
- #93 runnable examples: https://github.com/LLazyEmail/template-runtime-display/pull/93
- #94 CLI and rendering pipeline reference: https://github.com/LLazyEmail/template-runtime-display/pull/94
- #95 preview and color-scheme guide, withScheme fix: https://github.com/LLazyEmail/template-runtime-display/pull/95
- #97 email-template-workflows v3.1.1: https://github.com/LLazyEmail/template-runtime-display/pull/97
- #99 remaining lint rules, including the CodeQL fix `aaa559a`: https://github.com/LLazyEmail/template-runtime-display/pull/99
- #100 CTA wrapped in a table: https://github.com/LLazyEmail/template-runtime-display/pull/100
- #101 release corpus: https://github.com/LLazyEmail/template-runtime-display/pull/101
- #102 release publish dispatch fix, bot changeset repair, AI rules: https://github.com/LLazyEmail/template-runtime-display/pull/102
- #104 shared auto-rebase workflow: https://github.com/LLazyEmail/template-runtime-display/pull/104
- #106 Version packages (1.3.0): https://github.com/LLazyEmail/template-runtime-display/pull/106
- Open: #108 Dependabot fixes (draft), #86 and #87 Renovate: https://github.com/LLazyEmail/template-runtime-display/pull/108, https://github.com/LLazyEmail/template-runtime-display/pull/86, https://github.com/LLazyEmail/template-runtime-display/pull/87

## Issues and alerts

- #79 README dependency claim, still open although fixed by #78: https://github.com/LLazyEmail/template-runtime-display/issues/79
- #80 release for qualityReport, check: true and --fail-on, still open although released: https://github.com/LLazyEmail/template-runtime-display/issues/80
- CodeQL alert #16, `js/incomplete-multi-character-sanitization`, `src/quality/extraRules.ts`, fixed on the #99 merge ref: https://github.com/LLazyEmail/template-runtime-display/security/code-scanning/16
- Dependabot alerts #7 (minimatch, low), #8 (cross-spawn, critical), #9 and #10 (cross-spawn, high), all open and dev-only

## Runs

- Latest green CI on main (merge of #106): https://github.com/LLazyEmail/template-runtime-display/actions/runs/52396954492
- Latest green Generate on main: https://github.com/LLazyEmail/template-runtime-display/actions/runs/52396954453
- Latest green Release corpus on main: https://github.com/LLazyEmail/template-runtime-display/actions/runs/52396954432
- Latest green CodeQL Advanced on main: https://github.com/LLazyEmail/template-runtime-display/actions/runs/52396954547
- Earlier snapshot (16 November 2026): CI https://github.com/LLazyEmail/template-runtime-display/actions/runs/43806222667, Generate https://github.com/LLazyEmail/template-runtime-display/actions/runs/43806222732

## Related

- render-template: https://github.com/LLazyEmail/render-template
- generate-template: https://github.com/LLazyEmail/generate-template
- email-template-workflows: https://github.com/LLazyEmail/email-template-workflows
- pr-rebase: https://github.com/LLazyEmail/pr-rebase
