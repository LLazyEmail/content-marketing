# Sources: generator-markdown-to-html article

All facts in [`generator-markdown-to-html.md`](./generator-markdown-to-html.md) come from these files, PRs, issues and local runs. Measured on 29 December 2026 (Kyiv time) at `LLazyEmail/generator-markdown-to-html` `master` = `953f907` (`953f9074a98feb7eeb64ef4120b479ece6a2a7ea`, 18 November 2026).

## Repository

- Repo: https://github.com/LLazyEmail/generator-markdown-to-html (public, ISC license, created 2021-11-30 19:58 Kyiv time)
- Default branch: `master` (no `main` branch)
- History: 68 commits on `master` (`git rev-list --count HEAD`), 19 tracked files (`git ls-files | wc -l`)
- Line counts (`wc -l`): `src/index.ts` 104, `tests/index.test.ts` 97, `README.md` 106
- `package.json`: name `generator-markdown-to-html`, version `1.1.0`, author "Vadim", `engines.node` `>=18.0.0`, no `dependencies` field, all unified packages in `devDependencies`
- Not a Yeoman generator: no `generators/` folder, no prompts, no project templates; the only source file is `src/index.ts`, which exports `markdownToHtml`
- Tags: none (`gh api repos/LLazyEmail/generator-markdown-to-html/tags` returns 0). Releases: none (`.../releases` returns 0)
- npm: `npm view generator-markdown-to-html` returns `E404 Not Found`
- No `AGENTS.md` on `master` (draft #50 adds one)
- No ESLint config: `npx eslint .` fails with "ESLint couldn't find an eslint.config.* file."

## Files quoted or described

- `src/index.ts` (pipeline order, `remarkLinkAttributes`, `usePlugins`, options, `any` processor comment): https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/src/index.ts
- `README.md` (description, usage, options table with `gfm` and `linkAttributes` only, purity and sanitization notes, build outputs, examples, CI, releasing): https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/README.md
- `package.json` (exports map, scripts, `files: ["dist"]`, `prepublishOnly`): https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/package.json
- `tsup.config.ts` (`noExternal` list and comment): https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/tsup.config.ts
- `tsconfig.json` (`strict: false`): https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/tsconfig.json
- `vitest.config.ts`: https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/vitest.config.ts
- `tests/index.test.ts` (12 tests): https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/tests/index.test.ts
- `.github/workflows/ci.yml` (build-and-test on Node 22/24, package, smoke-test on Node 18/20/22/24): https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/.github/workflows/ci.yml
- `.github/workflows/publish.yml` (release tag check, provenance, `NPM_TOKEN`): https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/.github/workflows/publish.yml
- `scripts/smoke-test.sh`: https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/scripts/smoke-test.sh
- `.github/dependabot.yml` (ignores `typescript >=6.1.0`): https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/.github/dependabot.yml
- `renovate.json`: https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/renovate.json
- `examples/prefix-heading.ts`, `examples/custom-link-plugin.ts`, `examples/source.md`: https://github.com/LLazyEmail/generator-markdown-to-html/tree/953f907/examples
- `LICENSE` (ISC, Copyright (c) 2026 Vadim): https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/LICENSE
- `.vscode/launch.json` ("Debug Vitest"): https://github.com/LLazyEmail/generator-markdown-to-html/blob/953f907/.vscode/launch.json

## History

- `ec59256` 2021-11-30, Vadim, "init" (only `package.json`, version `1.0.0`)
- `40aa22b` 2021-11-30, Vadim, "move code" (`src/index.js` 122 lines, `src/source.md`, `src/workingExampleWithCustomPluginRemark.js`)
- `81c55fb` "move deps"; `28049b7` "add start script"; `4fac76b` "add launcher for debbugin in vscode"; `70906d1` "Create README.md"; `f9a375a` "Create dependabot.yml"; `b7bc1ac` Renovate Bot "Add renovate.json" (all 2021-11-30)
- `3ebc876` 2021-11-30, merge of #1 "Configure Renovate"
- `380569f` 2022-05-15, "Update README.md" (only commit between December 2021 and September 2026)
- README before the TypeScript migration (`git show 0dc4b50~1:README.md`): title plus a list of HackerNoon article links
- `src/index.js` before the migration (`git show 0dc4b50~1:src/index.js`): reads `./src/source.md`, demo plugins, prints the `VFile`, commented-out `unified-stream` stdin pipe
- 2026-09-16: Renovate merges #19, #6, #11, #3, #18, #9
- `0dc4b50` 2026-10-11, "feat: migrate to TypeScript, tsup, and Vitest" (version `1.0.0` → `1.1.0`), merged via #20
- `264135d` 2026-10-11, "ci: add GitHub Actions workflow for build and test"
- `9900eb4` 2026-10-17, "feat: export markdownToHtml API, fix tsconfig for CI, improve docs and examples"; `6e3041a`, `d0e0e11` remove old sample files moved to `examples/`; merged via #27 on 2026-10-18
- `9789c4b` 2026-11-04, "chore: prepare package for npm distribution" (adds `LICENSE`, `publish.yml`, `scripts/smoke-test.sh`, CI package checks), merged via #28

## Local commands and results

Run on Node 24.24.0, npm 11.21.2, clean clone of `master`:

- `npm ci`: ok
- `npm run typecheck`: ok
- `npm run build`: `dist/index.cjs` 420.04 KB, `dist/index.js` 419.49 KB, `dist/index.d.ts` and `dist/index.d.cts` 1.27 KB each, plus source maps (~1.01 MB each)
- `npm test`: 1 file, 12 tests passed
- `npm run smoke`: "ESM ok", "CJS ok", "node v24.24.0: smoke test passed"
- `npx publint@0.3.12 --strict`: "All good!"
- `npx @arethetypeswrong/cli@0.18.5 --pack . --profile node16`: green for node16 from CJS and ESM, and bundler
- `npm pack --dry-run`: 9 files (`LICENSE`, `README.md`, `dist/index.cjs`, `dist/index.cjs.map`, `dist/index.d.cts`, `dist/index.d.ts`, `dist/index.js`, `dist/index.js.map`, `package.json`); package size 603.8 kB, unpacked 3.0 MB
- `npx tsx examples/custom-link-plugin.ts`: outputs `<p><a href="https://developer.mozilla.org" target="_blank" rel="noopener" class="hello">an external link</a></p>`
- `npx tsx examples/prefix-heading.ts`: outputs `<p><a href="https://developer.mozilla.org" class="styles22">an external link</a></p>`; with a copy of `source.md` containing `# Title`, `Some text.` and a link, output is `<h1>Breaking Title</h1>` and the link text becomes "Breaking link"

Behaviour probes against `dist/index.js` on `master`:

| Input | Options | Output |
| --- | --- | --- |
| `# Hello, *world*!` | none | `<h1>Hello, <em>world</em>!</h1>` |
| `[docs](https://example.com)` | `linkAttributes: { target: '_blank', rel: 'noopener', className: 'external' }` | `<p><a href="https://example.com" target="_blank" rel="noopener" class="external">docs</a></p>` |
| `[docs](https://a.b)` | `linkAttributes: { class: 'x' }` | `<p><a href="https://a.b" class="x">a</a></p>` |
| `[docs][ref]` + `[ref]: https://example.com "T"` | `linkAttributes: { target: '_blank' }` | `<p><a href="https://example.com" title="T">docs</a></p>` (no `target`) |
| `[ref][]` and `[ref]` forms | `linkAttributes: { target: '_blank' }` | rendered without `target` |
| `[missing][ref]` | `linkAttributes: { target: '_blank' }` | `<p>[missing][ref]</p>` |
| GFM table | none | `<table>…</table>` |
| GFM table | `gfm: false` | paragraph with the literal pipes |
| `- [ ] todo` / `- [x] done` | none | `<ul class="contains-task-list">` with disabled checkboxes |
| `Visit https://example.com` | `linkAttributes: { rel: 'nofollow' }` | autolink gets `rel="nofollow"` |
| `<me@example.com>` | `linkAttributes: { target: '_blank' }` | `<a href="mailto:me@example.com" target="_blank">` |
| `Hello <b>bold</b> <script>alert(1)</script>` | none | `<p>Hello bold alert(1)</p>` |
| `[x](javascript:alert(1))` | none | `<p><a href="javascript:alert(1)">x</a></p>` |
| `[a](https://a.b "t")` | `linkAttributes: { href: 'https://other', title: 'new' }` | `href` and `title` overridden |
| footnote | `linkAttributes: { target: '_blank' }` | footnote reference and back-reference links unchanged |
| `![alt][r]` reference image | `linkAttributes: { target: '_blank' }` | `<p><img src="i.png" alt="alt"></p>` |
| `# H` | rehype plugin adding `className: ['heading']` | `<h1 class="heading">H</h1>` |
| `# H` | remark `[plugin, options]` tuple | `<h1>P: H</h1>` |
| `''`, whitespace only | none | `''` |
| `null`, `undefined` | none | `''` |
| `42` | none | `TypeError: Cannot use 'in' operator to search for 'cwd' in 42` |
| `'x'` | `remarkPlugins: 'nope'` | `TypeError: Expected usable value, not \`n\`` |

Same reference-link input built from draft #52 (`git checkout pr52 && npm run build`): `<p><a href="https://example.com" target="_blank">docs</a></p>`.

## Pull requests

Merged:

- [#1](https://github.com/LLazyEmail/generator-markdown-to-html/pull/1) Configure Renovate
- [#3](https://github.com/LLazyEmail/generator-markdown-to-html/pull/3), [#6](https://github.com/LLazyEmail/generator-markdown-to-html/pull/6), [#9](https://github.com/LLazyEmail/generator-markdown-to-html/pull/9), [#11](https://github.com/LLazyEmail/generator-markdown-to-html/pull/11), [#18](https://github.com/LLazyEmail/generator-markdown-to-html/pull/18), [#19](https://github.com/LLazyEmail/generator-markdown-to-html/pull/19): Renovate upgrades and config migration (merged 2026-09-16)
- [#20](https://github.com/LLazyEmail/generator-markdown-to-html/pull/20) feat: migrate to TypeScript, tsup, and Vitest
- [#27](https://github.com/LLazyEmail/generator-markdown-to-html/pull/27) feat: export markdownToHtml API and fix CI typecheck
- [#28](https://github.com/LLazyEmail/generator-markdown-to-html/pull/28) chore: prepare package for npm distribution
- [#37](https://github.com/LLazyEmail/generator-markdown-to-html/pull/37) chore: move bundled dependencies to devDependencies
- [#38](https://github.com/LLazyEmail/generator-markdown-to-html/pull/38) chore(dependabot): ignore typescript >=6.1
- [#40](https://github.com/LLazyEmail/generator-markdown-to-html/pull/40) Feat/custom plugins (`remarkPlugins`, `rehypePlugins`)
- [#41](https://github.com/LLazyEmail/generator-markdown-to-html/pull/41) test: expand coverage for images, code blocks, lists and task lists
- [#43](https://github.com/LLazyEmail/generator-markdown-to-html/pull/43) chore(deps-dev): bump eslint to 10.15.0 (last `master` commit)

Open on 29 December 2026 (all 7/7 checks green, `MERGEABLE`/`CLEAN`, 0 commits behind `master`):

- [#46](https://github.com/LLazyEmail/generator-markdown-to-html/pull/46) Dependabot: typescript-eslint 8.72.1 → 8.74.0
- [#47](https://github.com/LLazyEmail/generator-markdown-to-html/pull/47) Dependabot: @types/node 26.6.6 → 26.6.11
- [#48](https://github.com/LLazyEmail/generator-markdown-to-html/pull/48) Dependabot: vitest 5.1.0 → 5.1.2
- [#49](https://github.com/LLazyEmail/generator-markdown-to-html/pull/49) Dependabot: eslint 10.15.0 → 10.16.0
- [#50](https://github.com/LLazyEmail/generator-markdown-to-html/pull/50) docs: add AGENTS.md guide for AI agents (`AGENTS.md` +167, `README.md` +5)
- [#51](https://github.com/LLazyEmail/generator-markdown-to-html/pull/51) test: cover gfm: false, linkAttributes and custom remark/rehype plugins (`tests/options-and-plugins.test.ts`, 59 tests; pins old reference-link behaviour at lines 201–213)
- [#52](https://github.com/LLazyEmail/generator-markdown-to-html/pull/52) fix: apply linkAttributes to reference-style links (`src/index.ts` +7 −1, `tests/reference-links.test.ts`, 11 tests; merge order note about #51)
- [#53](https://github.com/LLazyEmail/generator-markdown-to-html/pull/53) docs: add runnable examples with a smoke test (4 examples, `examples/README.md`, `tests/examples.test.ts`)
- [#54](https://github.com/LLazyEmail/generator-markdown-to-html/pull/54) docs,test: add architecture guide and Markdown edge-case tests (`docs/architecture.md`, `tests/markdown-edge-cases.test.ts`, 69 tests)
- [#55](https://github.com/LLazyEmail/generator-markdown-to-html/pull/55) docs: add next-cycle execution plan (`docs/plans/next-cycle-execution-plan.md`)
- [#56](https://github.com/LLazyEmail/generator-markdown-to-html/pull/56) ci: add shared auto-rebase workflow (`.github/workflows/auto-rebase-prs.yml`, pinned to pr-rebase `d21107a`)

Test counts from the PR branches: #51 reports 71 passed (12 + 59), #52 reports 23/23 (12 + 11), #53 reports 18 (12 + 6), #54 reports 81/81 (12 + 69); #55 gives the combined total 12 + 11 + 59 + 6 + 69 = 157.

## Branches without a pull request (from #55)

Each is 1 commit ahead and 4 behind `master`, dated 2026-11-06: `chore/add-changelog`, `docs/contributing`, `docs/sanitization-notes`, `feat/frontmatter-support`, `feat/optional-sanitize` (broken: missing `rehype-sanitize` dependency, deletes the four tests from #41).

## Issues

- [#26](https://github.com/LLazyEmail/generator-markdown-to-html/issues/26) "start from there" (body is only a link to a chat)
- [#2](https://github.com/LLazyEmail/generator-markdown-to-html/issues/2) Dependency Dashboard (Renovate)

## Organization docs that mention the repository

- "Markdown path": https://github.com/LLazyEmail/.github/blob/main/profile/README.md and https://github.com/LLazyEmail/.github/blob/main/docs/architecture.md
- "Markdown → HTML via unified/remark/rehype (GFM by default)": https://github.com/LLazyEmail/.github/blob/main/docs/repositories.md
- "Generator Module": https://github.com/LLazyEmail/documentation/blob/main/docs/modules-index.md (description "FIXED"), https://github.com/LLazyEmail/documentation/blob/main/docs/organization/readme-index.md
- Code search for `generator-markdown-to-html` in LLazyEmail returns only this repository and documentation indexes (`gh search code`)

## External references

- unified: https://unifiedjs.com
- hast properties: https://github.com/syntax-tree/hast#properties
- publint: https://publint.dev
- Are the types wrong?: https://arethetypeswrong.github.io
